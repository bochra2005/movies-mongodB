import { type IMovie , type IMovieInput } from "../models/movies.models.js";
import { MovieModel } from "../models/movies.models.js";
import { movies } from "../seed.js";


// Les filtres de GET /api/movies, déjà vérifiés par le controller.
export interface IMovieFilters {
  q: string;
  genre: string;
  sort: string;
  page: number;
  pageSize: number;
}

// Ajoute un "\" devant les caractères spéciaux des regex : "a.b" -> "a\.b"
function escapeRegex(text: string): string {
 return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}




export async function findAllGenres(): Promise<string[]> {
  const genres : string[] = await MovieModel.distinct("genres").exec() ;
  return genres.sort()
 
}

export async function getMovieById(id: string){
  return await MovieModel.findById(id)
}

export async function searchMovies(filters: IMovieFilters) { 
  // 1. Recherche dans le titre (filter renvoie un nouveau tableau : on peut le trier sans toucher à movies)
  type filterType = {
    title?: {$regex:string;$options:string};
    genres?:string
  }

  const filter :filterType = {}

  const query = filters.q.trim();
  if (query !==""){
    filter.title = {$regex:query, $options:"i"}

  }
  // // 2. Genre
  if (filters.genre !== "") {
   filter.genres = filters.genre
  }
  // // 3. Tri
  let sort : Record<string, -1 | 1> ={};
  if (filters.sort === "rating") {
    sort={ ratingAverage:-1};
  }
  if (filters.sort === "year"){

   sort={ year:-1};
  }
  if (filters.sort === "title") {
    sort={ title: 1 }
  }

  // // 4. Pagination
const skip = (filters.page -1 )*filters.pageSize
//we will ask mongoDb for the data
const items = await MovieModel.find(filter).sort(sort).skip(skip).limit(filters.pageSize)

// pour calculer le nombre totale des films bch na3mlou cound documents fel model
const totalItems = await MovieModel.countDocuments(filter)
  return {
    items,
    totalItems,
    page: filters.page,
    pageSize: filters.pageSize,
    totalPages: Math.ceil(totalItems / filters.pageSize),
  };
}

export async function insertMovie(input: IMovieInput) {
  return await MovieModel.create(input)
}















  export async function replaceMovie(id: number, input: IMovieInput){
  return await MovieModel.findByIdAndUpdate(id, input);
}


export async function removeMovie(id: number)  {
  return await MovieModel.findByIdAndDelete(id);

}
