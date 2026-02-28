/* "map Databinding component"
import { useEffect, useState } from "react";
export function Databinding() {
    const [menuItems] =useState(['Home', 'Sale', 'Shop', 'Contact','Services']);

    useEffect(()  => {

    },[])
    return (
        <div className="container-fluid">
            <header className="p-2 mt-2 align-items-center bg-light d-flex justify-content-between">
                <div>
                    <span className="bi bi-justify"></span>
                    <span className="mx-2"></span>
                </div>
                <div>
                    <div clssName="input-group">
                        <input type="text" className="form-control" placeholder="search amazon" />
                        <button className="btn btn-warning bi bi-search"></button>
                    </div>
                </div>
                <nav>
                    {menuItems.map (item => <span className="mx-3" key={item}>{item}</span>)}
                </nav>
            </header>
            <section className="mt-3">
                <ul className="list-group w-25">
                  {menuItems.map(item => <li className="list-group-item list-group-item-danger " key={item}>{item}</li>)}
                </ul>
               <ul className="list-unstyled ms-4">
                {menuItems.map(item => <li key={item}> <input type="checkbox" /> <label>{item}</label></li>)}
               </ul>
            </section>

        </div>
    )   }  */


       /* "Binding Objects Type"
        import { useEffect, useState } from "react";
        export function Databinding () {
            const[product, setProduct] = useState ({Id:1, name:'TV',price:45000, cities:['hyd ','delhi,'],rating:{rat:4.3 , count:6000}});
        useEffect (() => {

        },[])
        
        return (
            <div className="container-fluid">
                <h4>Product Details</h4>
                <dl className="ms-4">
                    <dt>Product Id</dt>
                    <dd>{product.id}</dd>
                    <dt>Name</dt>
                    <dd>{product.name}</dd>
                    <dt>Price</dt>
                    <dd>{product.price.toLocaleString ('en-in',{style:'currency',currency:'INR'})}</dd>
                    <dt>Shipped To</dt>
                    <dd>
                        <ol>
                            {
                            product.cities.map(city=><li key={city}>{city}</li>)
                            }
                        </ol>
                    </dd>
                    <dt>Ratings</dt>
                    <dd>
                        {product.rating.rate} <span className="bi bi-star-fill text-success "></span>
                        [{product.rating.count}]
                    </dd>
                </dl>
            </div>
        )
        } */

       
       /* "Binding Array of objects"
        import { useEffect, useState } from "react"
        export function Databinding() {
            const [products] = useState(
                [
                    {Id:1,Name:"TV", Price:45000},
                    {Id:2,Name:"Mobile", Price:12000},
                    {Id:3,Name:"Watch", Price:3000},
                ]
            )
            useEffect(() =>{ 
        },[])
             return(
                <div className="container-fluid">
                <h3>Products Table</h3>
                <table className="table table-hover">
                <thead>
                    <tr>
                        <th>Name <span className="bi bi-sort-alpha-down"></span></th>
                        <th>Price <span className="bi bi-sort-alpha-down"></span></th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        products.map(product =>
                            <tr key = {product.Id}>
                                <td>{product.Name}</td>
                                <td>{product.Price}</td>
                                <td>
                                    <button className="btn btn-warning bi bi-pen-fill"></button>
                                    <button className="btn btn-danger bi bi-trash-fill mx-2"></button>
                                </td>
                            </tr>
                        )
                    }
                </tbody>
                </table>
                </div>
             )
        }*/


            
     /* "Binding data type"
     import { useEffect, useState } from "react";
    export function Databinding() {
        const[departure]=useState(new Date('2026-02-10 14:32;24' ));
        const[weekdays]=
        useState(['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']);
        const[months]= useState(['January','February','March','April','May']);

        useEffect(() => {

        },[])
              
        return (
            <div className="container-fluid">
                <h3>Departure : {departure.getDate()} {weekdays[departure.getDay()]}, {months[departure.getMonth()]} {departure.getFullYear()}</h3>
            </div>
        )
    }*/

        import moment from "moment";
import { useEffect, useState } from "react";

        export function Databinding() {
            const[departure]= useState(new Date ("2026-02-10 14:32:24"));

            useEffect(() => {

            },[])

            return(
                <div className="container-fluid p-4">
                    <h2>Departure : {moment(departure).format('dddd DD, MMMM YYYY')}</h2>
                </div>
            )
        }