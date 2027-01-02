import { PostPreviewsPage } from "../src/routes/post-previews";
import firstPage from "../public/jsons/page-1.json";

export default function Home() {
  return <PostPreviewsPage numPages={firstPage.numPages} />;
}
