import { Button } from "@usace/groundwork";
import { SlLogin, SlLogout } from "react-icons/sl";

export default function UserButton({ auth, username }) {

  return (
    <Button
      key='user'
      style='plain'
      color='white'
      size='md'
      onClick={async () => {
        if (auth.isAuth) {
          await auth.logout();
        } else {
          await auth.login();
        }
      }}
    >
      {auth.isAuth ? (
        <>
          Logout <SlLogout />
          <span className='italic font-light text-base'>{username}</span>
        </>
      ) : (
        <>
          Login <SlLogin />
        </>
      )}
    </Button>
  );
}
