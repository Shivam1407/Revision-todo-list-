import { useLoaderData } from "react-router-dom";

// Ye loader React Router ke liye hai. Component render hone se PEHLE data layega.
export const githubLoader = async () => {
  const res = await fetch("https://api.github.com/users/Shivam1407");
  return res.json();
};

export default function Home() {
  // Bina useEffect ke direct data mil gaya! No loading flicker.
  const data = useLoaderData(); 

  return (
    <section className="home-card">
      <h1>Welcome to Smart Dashboard</h1>
      <p><strong>GitHub User:</strong> {data.login}</p>
      <p><strong>Bio:</strong> {data.bio}</p>
      <p><strong>Followers:</strong> {data.followers}</p>
    </section>
  );
}