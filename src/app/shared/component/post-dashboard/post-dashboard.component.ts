import { ChangeDetectionStrategy, Component, OnDestroy, OnInit } from '@angular/core';
import { PostsService } from '../../service/posts.service';
import { Ipost } from '../../models/posts';
import { Observable, Subject, takeUntil } from 'rxjs';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { PostFormComponent } from '../post-form/post-form.component';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss'],
  changeDetection : ChangeDetectionStrategy.OnPush
})
export class PostDashboardComponent implements OnInit, OnDestroy{

  allPostsObs$ ! : Observable<Ipost[]>
  postsArr : Ipost[] = []
  destroy$ = new Subject<void>()

  constructor(
    private _postService : PostsService,
    private _matDailog : MatDialog
  ){}

  ngOnInit(): void {
    this.getAllPosts()
    this.allPostsObs$ = this._postService.fetchAllPosts()
  }

  getAllPosts(){
    this._postService.fetchAllPosts().subscribe({
      next : (data) => {
        console.log(data);
        this.postsArr = data
      },
      error : err => console.log(err)
      
      
    })
  }

  onPostAdd(){
let matConfig: MatDialogConfig = new MatDialogConfig()
    matConfig.width = "600px"
    matConfig.disableClose = true

    let matDialogRef = this._matDailog.open(PostFormComponent, matConfig)
    matDialogRef.afterClosed().subscribe({
      next: (post) => {
        this.postsArr.push(post)
      },
      error: err => console.log(err)

    })
  }

  onPostRemove(id : string){
    let getIndex = this.postsArr.findIndex(post => post.id === id)

    this.postsArr.splice(getIndex, 1) 
  }

  ngOnDestroy(): void {
    this.destroy$.next()
    this.destroy$.unsubscribe()
  }

}
