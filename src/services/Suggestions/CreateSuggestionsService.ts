import { instanceToPlain } from "class-transformer";
import { suggestionsRepository } from "../../repositories/SuggestionsRepository";

interface ICreateSuggestionRequest {
  subject: string;
  comments: string;
  sugestionType: string;
}

class CreateSuggestions {
  async execute({ subject, comments, sugestionType }: ICreateSuggestionRequest) {
    const suggestion = suggestionsRepository.create({
      subject,
      comments,
      sugestionType,
    });

    await suggestionsRepository.save(suggestion);

    return instanceToPlain(suggestion);
  }
}

export { CreateSuggestions };
