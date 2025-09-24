"use client";

import { Button } from "@/components/ui/button";
// import { toast } from "sonner";
import { Check, Cross, EyeIcon } from "lucide-react";
import axios from "axios";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { toast } from "react-toastify";
import Loader from "./loader";

const AddButton = () => {
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [link, setLink] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);

  const handleSubmit = async () => {
    if (password != process.env.NEXT_PUBLIC_PASSWORD) {
      toast.error("You are not Sahin Alam");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post("/api/shit", {
        title,
        description,
        link,
      });
      if (res.status === 201) {
        toast.success("Shit Added successfully");
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        // Handle Axios-specific errors
        toast(error.response?.data?.message || "An error occurred");
      } else {
        // Handle other types of errors
        toast.error("An unexpected error occurred");
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <Dialog>
      <DialogTrigger>
        <Button>
          Add <Cross />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Want to add some random shit?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently delete your
            account and remove your data from our servers.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Title
            </Label>
            <Input
              id="title"
              placeholder="Shit"
              className="col-span-3"
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              Describe it
            </Label>
            <Input
              id="description"
              placeholder="This shit is absolute shit"
              onChange={(e) => setDescription(e.target.value)}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="link" className="text-right">
              Link
            </Label>
            <Input
              id="link"
              placeholder="https://shitlink.shit"
              className="col-span-3"
              onChange={(e) => setLink(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="link" className="text-right">
              Prove you are Sahin
            </Label>
            <Input
              id="password"
              placeholder="some sort of password"
              className="col-span-2"
              onChange={(e) => setPassword(e.target.value)}
              type={`${visible ? "text" : "password"}`}
            />
            <EyeIcon
              className="w-4 h-4 col-span-1 hover:cursor-pointer focus:scale-50"
              onClick={() => setVisible(!visible)}
            />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button onClick={handleSubmit}>
              Add Shit <Check />
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
      {loading && <Loader />}
    </Dialog>
  );
};

export default AddButton;
