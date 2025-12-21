import React from 'react'
import ReactDOM from 'react-dom/client'

// const heading = document.createElement('h1')
// heading.innerHTML = 'Hello World from Javascript'
// const root = document.getElementById('root')
// root.appendChild(heading)

// const heading = React.createElement('h1',{id:"heading"},'Hello World from React')

const structure = React.createElement('div',{id: 'parent'},
    [
        React.createElement('div',{id: 'child1', key: 'child1'},
            [
                React.createElement('h1',{key: 'child1-h1'},'I am a h1 tag'),
                React.createElement('h2',{key: 'child1-h2'},'I am a h2 tag'),
            ]
        ),
        React.createElement('div',{id: 'child2', key: 'child2'},
            [
                React.createElement('h1',{key: 'child2-h1'},'I am a h1 tag'),
                React.createElement('h2',{key: 'child2-h2'},'I am a h2 tag'),
            ]
        )
    ]
)

// JSX - Javascript XML => transpilled into React.createElement (JS object) by babel => render into HTML element
const jsxheading = <h1 id="heading" className='hello'>Hello World using Namaste React 🚀</h1>

const Header = ({children})=>{
    return (
        <div className="heading">
            <h1>React tutorial</h1>
            <h2>Logout</h2>
            {children}
        </div>
    )
}

const MainPage = ()=>{
    return (
        <Header>How are you</Header>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'))
// root.render(jsxheading)

root.render(<MainPage />)