import { suggestionsRepository } from "../../repositories/SuggestionsRepository";

class ListSuggestionsServices {
  async execute() {
    return suggestionsRepository.find();
  }
}

export { ListSuggestionsServices };
