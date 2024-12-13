import React from "react";
import styles from "@/styles/Slot.module.css";
import {FileWithRelativePath} from "@/app/api/upload/route"

interface SlotProps {
  title: string;
  isUploaded: boolean;
  onUpload: (files: File[]) => void; // Accept multiple files (folder upload)
}

const Slot: React.FC<SlotProps> = ({ title, isUploaded, onUpload }) => {
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            console.log("Selected files:", files);
            files.forEach((file) => {
              console.log("File Name:", file.name);
              console.log("File Type:", file.type);
              console.log("File Size:", file.size, "bytes");
              console.log("Relative Path (if available):", (file as FileWithRelativePath).webkitRelativePath);
            });
        
            onUpload(files); // Pass files to the parent handler
          } else {
            console.warn("No files selected");
          }
        };
      

  return (
    <div className={styles.slot}>
      <span className={styles.title}>{title}</span>
      {isUploaded ? (
        <span className={styles.checkmark}>✔️</span>
      ) : (
        <label className={styles.uploadButton}>
          Upload Folder
          <input
            type="file"
            onChange={handleFileChange}
            webkitdirectory="" // Enables folder selection
            directory="" // Cross-browser compatibility
            multiple // Ensure multiple files can be selected
            style={{ display: "none" }}
          />
        </label>
      )}
    </div>
  );
};

export default Slot;
