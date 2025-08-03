export interface ChatHistory {
	id: string;
	title: string;
	messages: Array<{ role: string; content: string }>;
	timestamp: number;
	lastMessage: string;
}

export class Database {
	private static readonly DB_NAME = 'GroqDB';
	private static readonly DB_VERSION = 1;
	private static readonly STORE_NAME = 'chats';
	private db: IDBDatabase | null = null;

	public async init(): Promise<void> {
		return new Promise((resolve, reject) => {
			const request = indexedDB.open(Database.DB_NAME, Database.DB_VERSION);

			request.onerror = () => reject(new Error('Failed to open database'));
			request.onsuccess = () => {
				this.db = request.result;
				resolve();
			};
			request.onupgradeneeded = (event) => {
				const db = (event.target as IDBOpenDBRequest).result;
				if (!db.objectStoreNames.contains(Database.STORE_NAME)) {
					const store = db.createObjectStore(Database.STORE_NAME, { keyPath: 'id' });
					store.createIndex('timestamp', 'timestamp', { unique: false });
				}
			};
		});
	}

	private getStore(mode: IDBTransactionMode) {
		if (!this.db) {
			throw new Error('Database not initialized. Call init() first.');
		}
		return this.db.transaction(Database.STORE_NAME, mode).objectStore(Database.STORE_NAME);
	}

	private promisifyRequest<T>(request: IDBRequest<T>): Promise<T> {
		return new Promise((resolve, reject) => {
			request.onerror = () => reject(request.error);
			request.onsuccess = () => resolve(request.result);
		});
	}

	public async saveChat(chat: ChatHistory): Promise<void> {
		const store = this.getStore('readwrite');
		await this.promisifyRequest(store.put(chat));
	}

	public async getChats(): Promise<ChatHistory[]> {
		const store = this.getStore('readonly');
		const chats = await this.promisifyRequest(store.getAll());
		return chats.sort((a, b) => b.timestamp - a.timestamp);
	}

	public async getChat(chatId: string): Promise<ChatHistory | undefined> {
		const store = this.getStore('readonly');
		return this.promisifyRequest(store.get(chatId));
	}

	public async deleteChat(chatId: string): Promise<void> {
		const store = this.getStore('readwrite');
		await this.promisifyRequest(store.delete(chatId));
	}

	public async clearAllChats(): Promise<void> {
		const store = this.getStore('readwrite');
		await this.promisifyRequest(store.clear());
	}

	public generateChatId(): string {
		return `chat_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
	}

	public generateChatTitle(messages: Array<{ role: string; content: string }>): string {
		const firstUserMessage = messages.find((msg) => msg.role === 'user')?.content || '';
		if (!firstUserMessage) {
			return 'New Chat';
		}
		const title = firstUserMessage.substring(0, 40);
		return title.length < firstUserMessage.length ? `${title}...` : title;
	}
}
