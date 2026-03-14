export interface MovieDetails {
    Title?: string;
    Director?: string;
    Year?: string;
    imdbID?: string;
    Poster?: string;
    Genre?: string;
    Plot?: string;
    Error?: string;
    Response: string;
}

export interface SearchResult {
    Title?: string;
    Year?: string;
    imdbID?: string;
    Director?: string;
    Type?: string;
    Poster?: string;
    Ratings?: Ratings[];
    Plot?: string;
    Response: string;
}
export interface MovieResults {
    Search?: MovieDetails[];
    totalResults: string;
    Response: string;
    Error?: string;

}

export interface Ratings {
    Source: string;
    Value: string;
}
