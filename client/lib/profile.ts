export type ProfileData = {
  name: string;
  role: string;
  about: string;
  image: string | null;
};

export async function getProfileData(): Promise<ProfileData> {
  return {
    name: "Your Name",
    role: "Current role",
    about: "About section goes here.",
    image: null,
  };
}