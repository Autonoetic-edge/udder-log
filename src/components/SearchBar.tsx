import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Props = {
  onSearch: (cowId: string) => void;
};

const SearchBar = ({ onSearch }: Props) => {
  const [cowId, setCowId] = useState("");

  return (
    <form
      className="flex w-full max-w-md items-center gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch(cowId.trim());
      }}
    >
      <Input
        placeholder="Enter Cow ID (e.g., 1)"
        value={cowId}
        onChange={(e) => setCowId(e.target.value)}
      />
      <Button type="submit">Search</Button>
    </form>
  );
};

export default SearchBar;
