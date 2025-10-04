type StatusProps = {
  status: 'loading' | 'success' | 'error'
}

const Status = ({status} : StatusProps) => {
  let message = "";
  if (status === "loading") {
    message = "loading...";
  } else if (status === "success") {
    message = "data fetched successfully";
  } else if (status === "error") {
    message = "error fetching data";
  }
  return <div>status : {message}</div>;
};

export default Status;
