import axios from "axios";
import { useParams } from "next/navigation";
import PdfViewer from "@/components/pdfViewer";
import React from "react";

export default function Page() {
  const params = useParams();
  const slug = params.slug as string;
  const [fileUrl, setFileUrl] = React.useState<string | null>(null);

  React.useEffect(() => {
    axios
      .get(`http://localhost:8000/api/v1/pdf/${slug}`)
      .then((res) => setFileUrl(res.data.data.url))
      .catch((err) => setFileUrl(null));
  }, [slug]);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">PDF Viewer</h1>
      {fileUrl ? <PdfViewer fileUrl={fileUrl} /> : <div>Loading...</div>}
    </div>
  );
}
