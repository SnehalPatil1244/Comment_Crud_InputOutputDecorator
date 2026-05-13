import { Component, OnInit } from '@angular/core';
import { Snackbarservice } from '../../Service/Snackbar.service';
import { IComment } from '../../model/comment';

@Component({
  selector: 'app-comment-dashboard',
  templateUrl: './comment-dashboard.component.html',
  styleUrls: ['./comment-dashboard.component.scss']
})
export class CommentDashboardComponent implements OnInit {
editobj !: IComment
  constructor(private _snackbar : Snackbarservice) { }

  ngOnInit(): void {
  }

  CommentArr : Array<IComment>= [
    {
      fullName: 'Rahul Sharma',
      username: 'rahul123',
      body: 'Amazing post!',
      postId: '242',
      likes:' 12'
     
    },
    {
      fullName: 'Snehal Patil',
      username: 'snehal_dev',
      body: 'Very helpful content.',
      postId: '242',
      likes: '25'
      
    },
    {
      fullName: 'Priya Verma',
      username: 'priya_v',
      body: 'Thanks for sharing this.',
      postId: '242',
      likes: '18'
     
    },
    {
      fullName: 'Amit Kumar',
      username: 'amit_codes',
      body: 'Great explanation!',
      postId: '242',
      likes: '30'
      
    },
    {
      fullName: 'Neha Joshi',
      username: 'nehaj',
      body: 'This solved my issue.',
      postId: '242',
      likes: '9'
     
    }
  ];

 onaddcomment( CommentObj : IComment){
  this.CommentArr.push(CommentObj)
  this._snackbar.opensnackbar(`The New Comment Is ${CommentObj.fullName} Is Added Successfully !!`)

 }

 onremove(postId : string){
  let getindex = this.CommentArr.findIndex(s => s.postId === postId)
  this.CommentArr.splice(getindex,1)
  this._snackbar.opensnackbar(`The Comment Is Removed Successfully !! `)
 }

 onedit(comment : IComment){
  this.editobj = comment

 }

 onupdate(UpdateObj : IComment){
  let getindex = this.CommentArr.findIndex(s =>{
    return s.postId === UpdateObj.postId
  })
  this.CommentArr[getindex] = UpdateObj
  this._snackbar.opensnackbar(`The Comment Is Updated Successfully !!`) 
 }

 
 

}
