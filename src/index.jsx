const UserProfile = (props) => {
    const { userDetails } = props;
    const {name, age, uniqueNo} = userDetails;
    return (
        <li key={uniqueNo}>
            <h3>{name}</h3>
            <p>Age: {age}</p>
        </li>
    );
};

export default UserProfile