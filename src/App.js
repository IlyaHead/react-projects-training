import React from 'react';
import './index.scss';
import { Success } from './components/Success';
import { Users } from './components/Users';

// Тут список пользователей: "curl -H "x-api-key: reqres_955c923018c84e8eba8c6450fea24a96" https://reqres.in/api/users?page=2"

function App() {
  const [users, setUsers] = React.useState([]);
  const [invites, setInvites] = React.useState([]);
  const [isLoading, setLoading] = React.useState(true);
  const [success, setSuccess] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState('');

  React.useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json()).then((json) => {
      setUsers(json);
    }).catch(err => {
      console.warn(err);
      alert('Ошибка при получении пользоватлей')
    }).finally(() => setLoading(false));
  }, [])

  const onChangeSearchValue = (event) => {
    setSearchValue(event.target.value)
  }


  const onClickSendInvites = () => {
    setSuccess(true)
  }

  const onClickInvite = (id) => {
    if (invites.includes(id)) {
      setInvites(prev => prev.filter(_id => _id !== id))
    } else {
      setInvites(prev => [... prev, id]);
    }
  }

  return (
    <div className="App">
      {
        success ? <Success count={invites.length} /> : <Users 
          onChangeSearchValue={onChangeSearchValue}
          searchValue={searchValue} 
          items={users} 
          isLoading={isLoading}
          invites={invites}
          onClickInvite={onClickInvite} 
          onClickSendInvites={onClickSendInvites} />
      }
    </div>
  );
}

export default App;
