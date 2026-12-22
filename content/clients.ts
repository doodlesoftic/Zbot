export interface ClientLogo {
  name: string;
  file: string;
  website?: string;
}

export const clientsContent = {
  label: "Businesses that use Zbot",
  items: [] as ClientLogo[],
};
