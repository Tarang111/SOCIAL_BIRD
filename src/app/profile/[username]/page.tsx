
import {  getDbUserId, getUserProfileById } from '@/action/user.actio';
import ProfilePage from '@/components/ui/profilePage';


export default async function({params}:{params:{username:string}}) {
    const {username}=await params;
    const userId=await getDbUserId()
    if(!userId) return <h1>Login first</h1>
     
    return (
    <div><ProfilePage username={username} userId={userId}/></div>
  )
}

