import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,

} from "@/components/ui/popover"
import { MessageCircleHeart, PenIcon, Trash2 } from "lucide-react";
import { Textarea } from "./textarea";
import { useEffect, useState } from "react";
import { Button } from "./button";
import addcomment, { deleteComment, editComment, fetchComment } from "@/action/comment.action";
import toast from "react-hot-toast";
import { PopoverClose } from "@radix-ui/react-popover";

export function CommentOnPost({
  userId,
  postid,
  ownerid,
}: {
 userId:string
  postid: string;
  ownerid: string;
}) {
  const [comment, setcomment] = useState("");
  const [ecomment, setecomment] = useState("");
 const [loading,setloading]=useState(false)
 const [loading2,setloading2]=useState(false)
 const [loading3,setloading3]=useState(false)
 const [showedit,setshowedit]=useState("")
  async function handledelete(id:string) {
    try {
      setloading(true)
      const res= await deleteComment(id)
       toast.success("Deleted Successfully")
       setloading(false)
       fetchcomment();
    } catch (error) {
      toast.error("Some Error occured try again later")
    } finally {
      setloading(false)
    }
  }
 
  type CommentType = {
    id: string;
    createdAt: Date;
    authorId: string;
    content: string;
    postId: string;
    author: {
      id: string;
      name: string | null;
      image: string | null;
    };
  };

  const [comments, setcomments] = useState<CommentType[]>([]);

  // -----------------------------
  // POST A COMMENT
  // -----------------------------
  async function postcomment() {
    try {
      setloading2(true)
      const res = await addcomment(postid, comment, ownerid);

      if (res.success) {
        setloading2(false)
        toast.success(res.message);
        setcomment(""); // reset input
        fetchcomment(); // refresh comments
      }
      else
      {
        setloading2(false)
        toast.error(res.message);
      }
    } catch (error) {
      toast.error("Try again later");
    }
    finally {
      setloading(false)
    }
  }
   
  // -----------------------------
  // FETCH ALL COMMENTS (POPULATED)
  // -----------------------------
  function togglemenu(id:string)
  {
    setshowedit((prev)=>(prev==id?"":id))
  }
  async function fetchcomment() {
    try {
      const res = await fetchComment(postid);
      setcomments(res?.comment ?? []);
    } catch (error) {
      console.log(error);
    }
  }

  async function edittcomment(id:string,ecomment:string) {
   try {
      setloading3(true)
      const res = await editComment(id,ecomment);

      if (res.success) {
        setloading3(false)
        toast.success(res.message);
        setcomment(""); // reset input
        fetchcomment(); // refresh comments
      }
      else
      {
        setloading3(false)
        toast.error(res.message);
      }
    } catch (error) {
      toast.error("Try again later");
    }
    finally {
      setloading3(false)
      togglemenu(id)
     
    }
  }

  useEffect(() => {
    fetchcomment();
  }, []);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <MessageCircleHeart className="w-6 h-6 cursor-pointer" />
      </SheetTrigger>

      <SheetContent side="right" className="w-[95%]">
        <SheetHeader>
          <SheetTitle className="flex gap-1">
            Comments <p>({comments.length})</p>
          </SheetTitle>
        </SheetHeader>

        <div className="w-full flex flex-col gap-3 mt-2">
          {/* TEXTAREA */}
          <Textarea
            className="w-full h-[120px]"
            placeholder="Enter your comment..."
            value={comment}
            onChange={(e) => setcomment(e.target.value)}
          />

          {/* POST BUTTON */}
          <Button className="w-fit" onClick={postcomment}>
           {loading2 ? "Posting..." : "Post"}
          </Button>

          {/* COMMENTS LIST */}
          <div className="flex flex-col gap-4 mt-4">
            {comments.length === 0 && (
              <p className="text-gray-500">No comments yet.</p>
            )}

            {comments.map((c) => (
              <div
                key={c.id}
                className="flex gap-3  flex-col border-b pb-3"
              >
                <div className="flex justify-between">
                  <div className=" flex  gap-1">

                {/* AUTHOR IMAGE */}
                <img
                  src={c.author.image || "/default.png"}
                  className="w-10 h-10 rounded-full object-cover"
                />

                {/* COMMENT BODY */}
                <div>
                  <p className="font-semibold">{c.author.name ?? "Unknown"}</p>
                  <p className="text-sm text-gray-700">{c.content}</p>
                                                                                   
                  <span className="text-xs text-gray-400">
                    {new Date(c.createdAt).toLocaleString()}
                  </span>
                </div>
                </div>
                    {/* edit and delete */}
               {c.authorId==userId&& <div className=" h-fit flex items-center gap-2">
                <PenIcon className="w-5 h-5 cursor-pointer hover:text-blue-800" onClick={()=>{togglemenu(c.id)}}/>
                <Popover>
                       
                          <PopoverTrigger asChild>
                            <Trash2 className='md:w-6 md:h-6 w-4 h-4 cursor-pointer hover:text-red-600' />
                          </PopoverTrigger>
                       
                
                        <PopoverContent className='absolute right-0 top-0'>
                          <p>Are you sure you want to delete?</p>
                          <div className="flex gap-2 mt-2">
                            <Button onClick={()=>{handledelete(c.id)}}>
                              {loading ? "Deleting..." : "Yes"}
                            </Button>
                
                            {/* FIX: avoid nested buttons */}
                            <PopoverClose asChild>
                              <Button variant="secondary">No</Button>
                            </PopoverClose>
                          </div>
                        </PopoverContent>
                      </Popover>
                </div>}
                </div>
                       {/* {edit dialog} */}
                
          {showedit==c.id &&<div className=" w-[95%] flex flex-col gap-2  ">
                  <p>Edit here 👇 </p>
            <Textarea
            className="w-full h-[120px]"
            placeholder="Enter your comment..."
            defaultValue={c.content}
            onChange={(e) => setecomment(e.target.value)}
          />
            <Button className="w-fit" onClick={()=>{edittcomment(c.id,ecomment)}}>{loading3 ? "Editing..." : "Edit"}</Button>
                  
                 </div> }
              </div>
            ))}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
