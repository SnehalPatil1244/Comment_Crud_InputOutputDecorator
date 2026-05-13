import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IComment } from '../../model/comment';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-comment-card',
  templateUrl: './comment-card.component.html',
  styleUrls: ['./comment-card.component.scss']
})
export class CommentCardComponent implements OnInit {
@Input() getdata !: Array<IComment>
@Output() emitRemoveId : EventEmitter<string> = new EventEmitter<string>()
@Output() emitEditObj : EventEmitter<IComment> = new EventEmitter<IComment>()
  constructor(private _matdialog : MatDialog) { }

  ngOnInit(): void {
  }

  onRemove(postId : string){
    let config = new MatDialogConfig
    config.width = '400px'
    config.disableClose = true
    config.data = `Are You Sure ? You Want To Remove This With Id ${postId}`

    let matdialog = this._matdialog.open(GetConfirmationComponent,config)
    matdialog.afterClosed().subscribe(getconfirmation =>{
      if(getconfirmation){
        this.emitRemoveId.emit(postId)

      }
    })
    
  }

  onEdit(comment : IComment){
    this.emitEditObj.emit(comment)

  }

   trackByfunc(index : number, comment : IComment){
    return comment.postId
  }




}
