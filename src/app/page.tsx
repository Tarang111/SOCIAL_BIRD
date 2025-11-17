import { currentUser } from "@clerk/nextjs/server";
import { getUserById } from "@/action/user.actio";
import Createpost from "@/components/ui/createpost";
import Getpost from "@/components/ui/Getpost";
import Whotofollow from "@/components/ui/Whotofollow";

export default async function Home() {
  const user = await currentUser();

  if (!user) {
    return <div className="p-4 text-center">Please sign in to continue.</div>;
  }

  const userdata = await getUserById(user.id);

  if (!userdata) {
    return <div className="p-4 text-center">User not found.</div>;
  }

  return (
    <div className="w-full flex md:flex-row flex-col gap-5">
      <div className="md:w-[70%] w-[100%]">
        <Createpost userdata={userdata} />
      <Getpost/>
      </div>
       <div className="md:w-[30%] border p-2 rounded-lg w-[100%]">
                              <Whotofollow/>
      </div>
    </div>
  );
}
