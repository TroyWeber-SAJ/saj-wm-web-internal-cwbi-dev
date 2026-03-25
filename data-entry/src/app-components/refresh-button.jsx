import { Button } from "@usace/groundwork";
import { SlRefresh } from "react-icons/sl";
import "./spin.css";

export default function RefreshButton({ refetch, isFetching }) {
  return (
    <Button
      key='refresh'
      style='plain'
      color='white'
      size='md'
      onClick={() => refetch()}
      disabled={isFetching}
    >
      {isFetching ? "Refreshing..." : "Refresh"}{" "}
      <SlRefresh className={isFetching ? "spin" : ""} />
    </Button>
  );
}
