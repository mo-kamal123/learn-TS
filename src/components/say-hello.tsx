type Props = {
  data: {
    name: string;
    age: number;
  }
  onclick: () => void
};

const SayHello = ( {data, onclick} : Props) => {
  return (
    <>
      <div onClick={onclick }>
        hello {data.name} {data.age}
      </div>
    </>
  );
};

export default SayHello;
