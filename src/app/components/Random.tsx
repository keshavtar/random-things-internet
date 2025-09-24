import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
// import axios from "axios";
// import { toast } from "react-toastify";
import DeleteButton from "./DeleteButton";

interface RandomShitProps {
  random: {
    _id: string;
    title: string;
    link: string;
    description: string;
  }[];
}

const RandomShit: React.FC<RandomShitProps> = ({ random }) => {
  // const handleDelete = async (id: string) => {
  //   try {
  //     const response = await axios.delete("/api/shit", {
  //       data: {
  //         id: id,
  //       },
  //     });
  //     if (response.status === 200) {
  //       toast.success("Shit deleted successfully");
  //     }
  //   } catch (error) {
  //     toast.error("Shit not deleted because of some error");
  //   }
  // };

  return (
    <div className="w-full flex justify-center items-center flex-wrap gap-4">
      {random.map((item) => (
        <Card
          id={item._id}
          className="max-w-[30vw] text-gray-300"
          key={item._id}
        >
          <CardHeader>
            <CardTitle>{item.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{item.description}</p>
          </CardContent>
          <CardFooter className=" gap-2">
            <a href={item.link} target="_blank" rel="noreferrer">
              <Button variant="secondary">Check out</Button>
            </a>
            <DeleteButton id={item._id} title={item.title} />
          </CardFooter>
        </Card>
      ))}
    </div>
  );
};

export default RandomShit;
