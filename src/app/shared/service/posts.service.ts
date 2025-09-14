import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { enviroment } from 'src/enviroment/enviroment';
import { Ipost } from '../models/posts';

@Injectable({
  providedIn: 'root'
})
export class PostsService {

  BASE_URL : string = `${enviroment.BASE_URL}`
  POST_URL : string = `${enviroment.BASE_URL}/posts.json`

  constructor(
    private _http : HttpClient
  ) { }

  fetchAllPosts():Observable<Ipost[]>{
    return this._http.get<any>(this.POST_URL)
                                        .pipe(
                                            map(data =>{
                                                let postsArr : Ipost[] = []
                                                for (const key in data){
                                                    postsArr.push({
                                                        ...data[key],
                                                        id: key
                                                    }) 
                                                }
                                                return postsArr
                                            })
                                          
                                        )
  }

  createPost(post : Ipost):Observable<{name : string}>{
    return this._http.post<any>(this.POST_URL, post)
  }

  updatePost(updatedObj : Ipost):Observable<Ipost>{
    let UPDATED_URL = `${this.BASE_URL}/posts/${updatedObj.id}.json`
    return this._http.patch<Ipost>(UPDATED_URL, updatedObj)
  }

  removePost(id :string):Observable<any>{
    let REMOVE_URL = `${this.BASE_URL}/posts/${id}.json`
    return this._http.delete<any>(REMOVE_URL)
  }
}
