import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { uuidserive } from '../../Service/uuid.service';
import { IComment } from '../../model/comment';

@Component({
  selector: 'app-comment-form',
  templateUrl: './comment-form.component.html',
  styleUrls: ['./comment-form.component.scss']
})
export class CommentFormComponent implements OnInit,OnChanges {

  @ViewChild('fullname') fullname !: ElementRef;
  @ViewChild('username') username !: ElementRef;
  @ViewChild('comment') comment !: ElementRef;
  @ViewChild('likes') likes !: ElementRef;

 isInEditMode : boolean = false
 @Output() emitnewcomment : EventEmitter<IComment> = new EventEmitter<IComment>()
 @Input() geteditdata !: IComment
 @Output() emitUpdateobj : EventEmitter<IComment> = new EventEmitter<IComment>()
  constructor(private _uuid : uuidserive) { }


  ngOnChanges(changes: SimpleChanges): void {
    if(changes['geteditdata'].currentValue){
      this.isInEditMode = true
      this.fullname.nativeElement.value = this.geteditdata.fullName
      this.username.nativeElement.value = this.geteditdata.username
      this.comment.nativeElement.value = this.geteditdata.body
      this.likes.nativeElement.value = this.geteditdata.likes
    }
  }

  ngOnInit(): void {
  }

  onAdd(){
    if(this.fullname.nativeElement.value && this.username.nativeElement.value && this.comment.nativeElement.value && this.likes.nativeElement.value){
      let CommentObj : IComment = {
        fullName : this.fullname.nativeElement.value,
        username : this.username.nativeElement.value,
        body : this.comment.nativeElement.value,
        likes : this.likes.nativeElement.value,
        postId : this._uuid.uuid(),
        
    
      }

      this.emitnewcomment.emit(CommentObj)

      this.fullname.nativeElement.value = ''
      this.username.nativeElement.value = ''
      this.comment.nativeElement.value = ''
      this.likes.nativeElement.value = ''

    }

  }

  onUpdate(){
    if(this.fullname.nativeElement.value && this.username.nativeElement.value && this.comment.nativeElement.value && this.likes.nativeElement.value){
      let UpdateObj : IComment = {
        fullName : this.fullname.nativeElement.value,
        username : this.username.nativeElement.value,
        body : this.comment.nativeElement.value,
        likes : this.likes.nativeElement.value,
        postId : this.geteditdata.postId
        
    
      }

      this.emitUpdateobj.emit(UpdateObj)
       this.isInEditMode = false
      this.fullname.nativeElement.value = ''
      this.username.nativeElement.value = ''
      this.comment.nativeElement.value = ''
      this.likes.nativeElement.value = ''

    }
    
  }

}
