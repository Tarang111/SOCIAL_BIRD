import { getAllPost } from '@/action/post.actio'
import { Delete, DeleteIcon, Inbox, MessageCircleHeart, ThumbsUp, Trash2 } from 'lucide-react'
import React from 'react'
import Likepost from './Likepost'
import { getDbUserId } from '@/action/user.actio'
import Deletepost from './Deletepost'
import Link from 'next/link'

async function Getpost() {
  const userId = await getDbUserId()
  if (!userId) return

  const res = await getAllPost() || []

  return (
    <div className="w-full mt-5 flex flex-col gap-3 ">
      {
        res.map((item) => (
          <div key={item.id} className="w-[98%] mx-auto flex flex-col border gap-1 p-1 rounded-lg">
            <div className="w-full flex justify-between gap-1">

              {/* user image + details */}
              <div className="flex md:gap-2 gap-1.5">

                <div className="w-8 h-8 rounded-full overflow-hidden">
                  <Link href={`/profile/${item.author.username}`}>
                    {item.author.image ? (
                      <img
                        src={item.author.image}
                        className="rounded-full w-full h-full object-cover"
                        alt=""
                      />
                    ) : (
                      <img
                        src="/default-avatar.png"
                        className="rounded-full w-full h-full object-cover"
                        alt=""
                      />
                    )}
                  </Link>
                </div>

                {/* username, name, date */}
                <div className="flex md:gap-2 gap-1">
                  <Link href={`/profile/${item.author.username}`}>
                    <p className='font-bold md:text-2xl text-[12px]'>{item.author.name}</p>
                  </Link>
                  <p className='md:text-[15px] text-[10px] font-light'>@ {item.author.username}</p>
                  <p className='md:text-[15px] text-[10px] font-light'>{item.createdAt.toISOString().slice(0, 10)}</p>
                </div>

              </div>

              <Deletepost
                userid={userId || ""}
                creatorid={item.author.id}
                postid={item.id}
              />
            </div>

            {/* content */}
            <div className="w-[92%] mx-auto flex flex-col gap-2 ">
              <p>{item.content}</p>

              {/* post image */}
              {item.image && (
                <div className="w-full md:h-[500px] h-[280px] border rounded-lg overflow-hidden">
                  <img
                    src={item.image}
                    className="w-full h-full object-cover rounded-lg"
                    alt=""
                  />
                </div>
              )}
            </div>

            <Likepost
              postId={item.id}
              ownerid={item.author.id}
              numberlike={item._count.likes}
              numbercomment={item._count.comments}
              userid={userId}
            />
          </div>
        ))
      }
    </div>
  )
}

export default Getpost
