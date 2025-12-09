


// import {Message} from "@/types/Message";
// import { useEffect, useState } from "react";
// import getMessage from "@/services/MessageServices";
import Link from "next/link";

export default function Page() {
  // const [data, setData] = useState<Message>({title: "", description: ""});

  // useEffect(() => {
  //   const fetchData = async () => {
  //     const response = await getMessage();
  //     console.log("ga",response)
  //     setData(response)
  //   }
  //   fetchData();
  // },[]);

  return (
    <>
    <Link href={"/home"}>Go to Page</Link>
    <Link href={"/api-manage"}>Go to Api_DashBoard</Link>
    </>
  );
}
