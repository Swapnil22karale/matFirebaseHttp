import { ChangeDetectionStrategy, Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { PostsService } from '../../service/posts.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Ipost } from '../../models/posts';
import { Subject, takeUntil } from 'rxjs';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss'],
  changeDetection : ChangeDetectionStrategy.OnPush

})
export class PostFormComponent implements OnInit , OnDestroy{
  postForm ! : FormGroup
  userIdArr : Array<number> = [1,2,3,4,5,6,7,8,9,10]
  isInEditMode : boolean = false
  editPostObj ! : Ipost 
  destroy$ = new Subject<void>()

  constructor(
    private _snackbar : SnackbarService,
    private _postService : PostsService,
    private _matDailogRef : MatDialogRef<PostFormComponent>,
    @Inject(MAT_DIALOG_DATA) postObj : Ipost
  ){
    this.createPostForm()
    console.log(postObj);
    if(postObj){
      this.editPostObj = postObj
      this.isInEditMode = true
      this.postForm.patchValue(postObj)
    }
  }

  ngOnInit(): void {

  }

  createPostForm(){
    this.postForm = new FormGroup({
      title : new FormControl(null,[Validators.required]),
      content : new FormControl(null,[Validators.required]),
      userId : new FormControl(null,[Validators.required])
    })
  }

  onPostSubmit(){
   if(this.postForm.valid){
      let postObj : Ipost = this.postForm.value;
      console.log(postObj);
      this.postForm.reset()
      
      this._postService.createPost(postObj)
        .pipe(
          takeUntil(this.destroy$)
        )
        .subscribe({
          next : res =>{
            console.log(res);
             this._snackbar.openSnackBAr('Post is Created Successfully')
            this._matDailogRef.close({...postObj , id : res.name})
          },
          error : err =>{
            console.log(err);
          }
        })
   }
  }

  onPostUpdate(){
    if(this.postForm.valid){
      let UPDATED_OBJ : Ipost = {...this.postForm.value , id : this.editPostObj.id}
      console.log(UPDATED_OBJ);
      
      this._postService.updatePost(UPDATED_OBJ)
        .pipe(
          takeUntil(this.destroy$)
        )
        .subscribe({
          next : res =>{
            console.log(res);
            this._snackbar.openSnackBAr('The Post is Updated Successfully !!')
            this._matDailogRef.close(UPDATED_OBJ)
          },
          error : err =>{
            console.log(err);
           this._snackbar.openSnackBAr(err) 
          }
        })
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next()
    this.destroy$.unsubscribe()
  }
}
