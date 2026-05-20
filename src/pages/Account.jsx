import MobileContainer from "../components/MobileContainer";

function Account() {

  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  return (
    <MobileContainer>

      <div className="account-page">

        <h2>Account Settings</h2>

        <div className="profile">

          <img
            src="https://i.pravatar.cc/150"
            alt="profile"
          />

          <div>

            <h3>{user.name}</h3>

            <p>{user.email}</p>

          </div>

        </div>

        <p>
          Lorem Ipsum Dolor Sit Amet,
          Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor.
        </p>

      </div>

    </MobileContainer>
  );
}

export default Account;