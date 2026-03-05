import { createStackNavigator } from '@react-navigation/stack';
import Jokesonicemattbs from './Jokesonicemattbs';
import Jokesonicemateldr from '../Matelogscrns/Jokesonicemateldr';
import Jokesonicemateonbrd from '../Matelogscrns/Jokesonicemateonbrd';
import Jokesonicematesetup from '../Matelogscrns/Jokesonicematesetup';
import Jokesonicematecreatesessn from '../Matelogscrns/Jokesonicematecreatesessn';
import Jokesonicematesessnmap from '../Matelogscrns/Jokesonicematesessnmap';
import Jokesonicematesessnstart from '../Matelogscrns/Jokesonicematesessnstart';
import Jokesonicematesessndetails from '../Matelogscrns/Jokesonicematesessndetails';
import Jokesonicematequesetup from '../Matelogscrns/Jokesonicematequesetup';
import Jokesonicematequegame from '../Matelogscrns/Jokesonicematequegame';

// screens imports

const Stck = createStackNavigator();

const Jokesonicemasstck = () => {
  return (
    <Stck.Navigator screenOptions={{ headerShown: false }}>
      <Stck.Screen name="Jokesonicemateldr" component={Jokesonicemateldr} />
      <Stck.Screen name="Jokesonicemateonbrd" component={Jokesonicemateonbrd} />
      <Stck.Screen name="Jokesonicemattbs" component={Jokesonicemattbs} />
      <Stck.Screen name="Jokesonicematesetup" component={Jokesonicematesetup} />
      <Stck.Screen
        name="Jokesonicematecreatesessn"
        component={Jokesonicematecreatesessn}
      />
      <Stck.Screen
        name="Jokesonicematesessnmap"
        component={Jokesonicematesessnmap}
      />
      <Stck.Screen
        name="Jokesonicematesessnstart"
        component={Jokesonicematesessnstart}
      />
      <Stck.Screen
        name="Jokesonicematesessndetails"
        component={Jokesonicematesessndetails}
      />
      <Stck.Screen
        name="Jokesonicematequesetup"
        component={Jokesonicematequesetup}
      />
      <Stck.Screen
        name="Jokesonicematequegame"
        component={Jokesonicematequegame}
      />
    </Stck.Navigator>
  );
};

export default Jokesonicemasstck;
