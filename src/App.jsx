import transactions from '../transactions.json'
import List from './component_List/Component_List'
import ComponentListTop from './component_List/Component_List_top';

function App() {

    return (
        <>
            <ComponentListTop />

            {transactions.map((payment) => {
                const { id } = payment;
                return <List props={payment} key={id} />

            })}
        </>
    );

}

export default App
