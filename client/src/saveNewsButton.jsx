import React, { useState } from "react";
import { Button, useToast } from "@chakra-ui/react";
const SaveNewsButton = ({ articleUrl, title, imageUrl, initiallySaved = false }) => {
  const [isSaved, setIsSaved] = useState(initiallySaved);
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const toggleSave = async () => {

    const userId = localStorage.getItem("userId");
    if (!userId) {
      toast({ title: "Please login to save articles.", status: "warning", duration: 3000 });
      return;
    }
    setIsLoading(true);
    try {
      if (isSaved) {
        console.log("3. Attempting to UNSAVE...");
        await fetch("http://localhost:5000/api/saved-news", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId, articleUrl }),
        });
        setIsSaved(false);
      } else {
        console.log("3. Attempting to SAVE...");
        await fetch("http://localhost:5000/api/saved-news", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId, articleUrl, imageUrl, title }),
        });
        setIsSaved(true);
      }
      console.log("4. Request finished successfully!");
    } catch (error) {
      console.error("Error toggling save status:", error);
      toast({ title: "Something went wrong.", status: "error", duration: 3000 });
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <Button
      onClick={toggleSave}
      isLoading={isLoading}
      size="sm"
      mt={3}
      colorScheme={isSaved ? "purple" : "gray"}
      variant={isSaved ? "solid" : "outline"}
      rounded="full"
    >
      {isSaved ? "★ Saved" : "☆ Save"}
    </Button>
  );
};
export default SaveNewsButton;