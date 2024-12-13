import "react";

declare module "react" {
  interface InputHTMLAttributes<T> extends HTMLAttributes<T> {
    webkitdirectory?: boolean | string;
    mozdirectory?: boolean | string;
    directory?: boolean | string;
  }
}
