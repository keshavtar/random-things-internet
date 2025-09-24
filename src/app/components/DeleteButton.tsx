"use client";

import { Button } from "@/components/ui/button";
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

import { Check, EyeIcon } from "lucide-react";

const DeleteButton = ({ id, title }: { id: string; title: string }) => {
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [inputTitle, setInputTitle] = useState("");

  const handleDelete = async (id: string) => {
    if (password != process.env.NEXT_PUBLIC_PASSWORD) {
      toast.error("You are not Sahin");
      return;
    }
    setLoading(true);
    try {
      const response = await axios.delete("/api/shit", {
        data: {
          id: id,
        },
      });
      if (response.status === 203) {
        toast.success("Shit deleted successfully");
      }
    } catch (err) {
      toast.error("Shit not deleted because of some error:");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger>
        <Button variant="destructive">Delete</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you sure?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently delete your
            shit.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="flex items-center justify-center gap-2">
            Type <strong>&quot;{title.trim()}&quot;</strong> to delete
          </div>
          <Input
            id="title"
            placeholder="some sort of password"
            className="col-span-4 text-center"
            onChange={(e) => setInputTitle(e.target.value)}
          />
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
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleDelete(id);
                }
              }}
            />
            <EyeIcon
              className="w-4 h-4 col-span-1 hover:cursor-pointer focus:scale-50"
              onClick={() => setVisible(!visible)}
            />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button
              variant={inputTitle === title.trim() ? "destructive" : "default"}
              disabled={inputTitle !== title.trim()}
              onClick={() => handleDelete(id)}
            >
              Delete Shit <Check />
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
      {loading && <Loader />}
    </Dialog>
  );
};

export default DeleteButton;
