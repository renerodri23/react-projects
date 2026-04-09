function withLoading<T extends object>(Component: React.ComponentType<T>){
  return (props: T & {isLoading: boolean}) => {
    const {isLoading, ...rest } = props;

    return isLoading ? <p>Loading...</p> : <Component{...rest as T} />;
  };
}

type UserProps = {
  name: string;
}
const UserComponent = ({name }: UserProps) => {
  return <p>Hello, {name}!</p>;
};

const UserWithLoading = withLoading(UserComponent);

export const ParentComponent = () => {
  return (
    <div>
      <UserWithLoading name="Developer" isLoading={false}/>
      <UserWithLoading name="Developer" isLoading={true}/>

    </div>
  );
};
