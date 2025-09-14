import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { Ipost } from '../../models/posts';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { PostFormComponent } from '../post-form/post-form.component';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { PostsService } from '../../service/posts.service';
import { SnackbarService } from '../../service/snackbar.service';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss'],
  changeDetection:ChangeDetectionStrategy.OnPush  
})

export class PostCardComponent implements OnInit, OnDestroy{
  @Input() postObj ! : Ipost
  @Output() remmovePostEvent = new EventEmitter
  destroy$ = new Subject<void>()

  constructor(
    private _matdialog: MatDialog,
    private _postService : PostsService,
    private _snackbar : SnackbarService
  ){}

  ngOnInit(): void {
    
  }
  onEdit() : void{
    // open matDialog with postComponent
    let matConfig = new MatDialogConfig()

    matConfig.width = "600px"
    matConfig.data = this.postObj
   let matDialogRef =   this._matdialog.open(PostFormComponent , matConfig)

    // patch data in form
    matDialogRef.afterClosed()
      .subscribe(res =>{
        this.postObj = res
      })
  }

  onRemove(){
    let matConfig = new MatDialogConfig()
    matConfig.width = "400px"

    let matDialog = this._matdialog.open(GetConfirmComponent,matConfig)

    matDialog.afterClosed()
      .subscribe(responce =>{
        if(responce){
          this._postService.removePost(this.postObj.id)
            .pipe(
              takeUntil(this.destroy$)
            )
            .subscribe({
              next : data =>{
                console.log(data);
                this._snackbar.openSnackBAr(`The post ${this.postObj.title} is Remove Successfully !!`)
                this.remmovePostEvent.emit(this.postObj.id)
              },
              error : err =>{
                console.log(err);
                this._snackbar.openSnackBAr(err)
              }
            })
        }
      })
  }

  ngOnDestroy(): void {
    this.destroy$.next()
    this.destroy$.unsubscribe()
  }
}
