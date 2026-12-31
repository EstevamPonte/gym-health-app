import { Request, Response } from "express";
import { ListSuggestionsServices } from "../../services/Suggestions/ListSuggestionsServices";

class ListSuggestionsController {
  async handle(request: Request, response: Response) {
    const listSuggestionsService = new ListSuggestionsServices();

    const suggestions = await listSuggestionsService.execute();

    return response.json(suggestions)
  }
}

export {ListSuggestionsController}