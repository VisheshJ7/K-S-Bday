import Opening from './components/Opening.jsx'
import Letter from './components/Letter.jsx'
import KrishaCollage from './components/KrishaCollage.jsx'
import Us from './components/Us.jsx'
import Strength from './components/Strength.jsx'
import UntilJuly from './components/UntilJuly.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import AudioPlayer from './components/AudioPlayer.jsx'

function App() {
    return (
        <div className="page">
            <AudioPlayer />
            <Opening />
            <Letter />
            <KrishaCollage />
            <Us />
            <Strength />
            <UntilJuly />
            <SiteFooter />
        </div>
    )
}

export default App
