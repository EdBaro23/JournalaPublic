"use client"

import React, { useState } from "react";
import Slot from "./Slot";
import { FileWithRelativePath } from "@/app/api/upload/route";

const UploadSlots = () => {
  const [slots, setSlots] = useState([
    { title: "Instagram", isUploaded: false },
    { title: "Google", isUploaded: false },
    { title: "Discord", isUploaded: false },
  ]);

  const handleUpload = async (slotTitle: string, files: File[]) => {
    console.log("Uploading files for slot:", slotTitle, files);
    const formData = new FormData();

    files.forEach((file) => {
      console.log("File Details:", {
        name: file.name,
        type: file.type,
        size: `${file.size} bytes`,
        relativePath: (file as FileWithRelativePath).webkitRelativePath,
      });
      formData.append("file", file);
    });

    formData.append("slot", slotTitle);

    console.log("FormData contents:");
    for (const pair of formData.entries()) {
      console.log(`${pair[0]}:`, pair[1]);
    }

    try {
      console.log("Sending upload request...");
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      console.log("Server response:", response);

      if (response.ok) {
        const result = await response.json();
        console.log("Server result:", result);
        alert("Upload successful!");

        // Update the state for the uploaded slot
        setSlots((prevSlots) =>
          prevSlots.map((slot) =>
            slot.title === slotTitle ? { ...slot, isUploaded: true } : slot
          )
        );
      } else {
        console.error("Upload failed with status:", response.status);
        alert(`Upload failed: ${response.statusText}`);
      }
    } catch (error) {
      console.error("Error during file upload:", error);
      alert("An error occurred during the upload process.");
    }
  };

  return (
    <div>
      {slots.map((slot) => (
        <Slot
          key={slot.title}
          title={slot.title}
          isUploaded={slot.isUploaded}
          onUpload={(files) => handleUpload(slot.title, files)}
        />
      ))}
    </div>
  );
};

export default UploadSlots;
