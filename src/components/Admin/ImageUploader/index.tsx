"use client";

import { ImageUpIcon } from "lucide-react";
import { Button } from "../../Button";
import { useRef, useState, useTransition } from "react";
import { toast } from "react-toastify";
import { UploadImageAction } from "@/src/actions/upload/upload-image-action";

const uploadMaxSize =
  Number(process.env.NEXT_PUBLIC_IMAGE_UPLOAD_MAX_SIZE) || 921600;

type ImageUploaderProps = {
  disabled?: boolean;
};

export function ImageUploader({ disabled = false }: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, startTransition] = useTransition();
  const [imgUrl, setImgUrl] = useState("");

  function handleClick() {
    if (!fileInputRef.current) return;
    fileInputRef.current.click();
  }

  function handleChange() {
    toast.dismiss();

    const fileInput = fileInputRef.current;
    if (!fileInput) {
      setImgUrl("");
      return;
    }

    const file = fileInput?.files?.[0];
    if (!file) {
      setImgUrl("");
      return;
    }

    if (file.size > uploadMaxSize) {
      const readableMaxSize = (uploadMaxSize / 1024).toFixed(2);
      toast.error(
        `Imagem muito grande. Tamanho máximo permitido é ${readableMaxSize}KB`,
      );
      fileInput.value = "";
      setImgUrl("");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    startTransition(async () => {
      const result = await UploadImageAction(formData);
      if (result.error) {
        toast.error(result.error);
        setImgUrl("");
        return;
      }

      setImgUrl(result.url);
      toast.success("Imagem enviada");
    });

    fileInput.value = "";
  }

  return (
    <div className="flex flex-col gap-4 py-4">
      <Button
        onClick={handleClick}
        type="button"
        className="self-start"
        variant="ghost"
        disabled={isUploading || disabled}
      >
        <ImageUpIcon /> Enviar imagem
      </Button>

      {!!imgUrl && (
        <div className="flex flex-col gap-4">
          <p>
            <b>URL: </b>
            {imgUrl}
          </p>

          {/* eslint-disable-next-line */}
          <img className="rounded-lg" src={imgUrl} />
        </div>
      )}

      <input
        onChange={handleChange}
        ref={fileInputRef}
        className="hidden"
        type="file"
        name="file"
        accept="image/*"
        disabled={isUploading || disabled}
      />
    </div>
  );
}
