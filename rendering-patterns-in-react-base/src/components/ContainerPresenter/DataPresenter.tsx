import React from "react";

type DataItem = {
  id: number,
  name: string,
  description: string,
  image: string;
}

type DataPresentProps = {
  data: DataItem[];
}
export const DataPresenter: React.FC<DataPresentProps> = ({data}) => {
  return (
    <>
    {data.map((item) => (
      <React.Fragment>
        <img src={item.image} alt={item.name}/>
        <em>{item.description}</em>
      </React.Fragment>
    ))}
    </>
  );
};
