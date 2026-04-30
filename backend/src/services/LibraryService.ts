import { AppDataSource } from "../config/database";
import { Book, BookIssue, BookIssueStatus } from "../entities/Library";
import { Repository } from "typeorm";

export class LibraryService {
  private bookRepo: Repository<Book>;
  private issueRepo: Repository<BookIssue>;

  constructor() {
    this.bookRepo = AppDataSource.getRepository(Book);
    this.issueRepo = AppDataSource.getRepository(BookIssue);
  }

  async getBooks(filters: any) {
    const { search, category } = filters;
    const queryBuilder = this.bookRepo.createQueryBuilder("book");

    if (category) queryBuilder.andWhere("book.category = :category", { category });
    if (search) {
      queryBuilder.andWhere(
        "(book.title ILIKE :search OR book.author ILIKE :search OR book.isbn ILIKE :search)",
        { search: `%${search}%` }
      );
    }

    return await queryBuilder.getMany();
  }

  async addBook(data: Partial<Book>) {
    const book = this.bookRepo.create(data);
    return await this.bookRepo.save(book);
  }

  async updateBook(id: string, data: Partial<Book>) {
    await this.bookRepo.update(id, data);
    return await this.bookRepo.findOne({ where: { id } });
  }

  async deleteBook(id: string) {
    return await this.bookRepo.delete(id);
  }

  async issueBook(issueData: any) {
    const issue = this.issueRepo.create({
      ...issueData,
      status: BookIssueStatus.ISSUED,
      issueDateAD: new Date(),
    });
    
    // Decrease available copies
    const book = await this.bookRepo.findOne({ where: { id: issueData.bookId } });
    if (book && book.availableCopies > 0) {
      book.availableCopies -= 1;
      await this.bookRepo.save(book);
    } else {
      throw new Error("Book not available");
    }

    return await this.issueRepo.save(issue);
  }

  async returnBook(issueId: string, returnData: any) {
    const issue = await this.issueRepo.findOne({ where: { id: issueId }, relations: ["book"] });
    if (!issue) throw new Error("Issue record not found");

    issue.status = BookIssueStatus.RETURNED;
    issue.returnDateAD = new Date();
    issue.returnDateBS = returnData.returnDateBS;
    issue.fineAmount = returnData.fineAmount || 0;
    
    // Increase available copies
    if (issue.book) {
      issue.book.availableCopies += 1;
      await this.bookRepo.save(issue.book);
    }

    return await this.issueRepo.save(issue);
  }
}
