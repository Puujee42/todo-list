export function Tabs(props){
    const tabs = ['All', 'Open', 'Complete']
    const {todos, selectedTab, setSelectedTab} = props
    return(
        <nav className="tab-container">
            {tabs.map((tab,tabIndex)=>{
                const numberOfTasks = tab === 'All' ? todos.length : tab === 'Open' ? todos.filter(val=>!val.complete).length : todos.filter(val=>val.complete).length
               return(
                     <button className={"tab-button " + (tab === selectedTab ? 'tab-selected' : '')} onClick={()=>{setSelectedTab(tab)}} key={tabIndex}>
                        <h4>{tab} <span>{numberOfTasks}</span></h4>
                    </button>
               )
            })}            
        </nav>
    )
}