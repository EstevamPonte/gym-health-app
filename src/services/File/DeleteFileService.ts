import { fileRepository } from "../../repositories/FileRepository";

class DeleteFileService {
  async execute(fileId: string) {
    const file = await fileRepository.findOne({ where: { id: fileId } });

    if (!file) {
      throw new Error("A ficha não existe");
    }

    await fileRepository.delete(fileId);

    return { deletedID: fileId };
  }
}

export { DeleteFileService };
