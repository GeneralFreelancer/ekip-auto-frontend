import style from "./TableBody.module.scss";
import React from "react";

const TableBodyMobile = (props) => {
  return props.data.map(
    ({ id, title, favorite, SKU, price, minQuantity, image, quantity }, i) => (
      <React.Fragment key={i + 1}>
        <tr>
          <th colSpan={2} className={style.th_head}>
            №
          </th>
        </tr>
        <tr>
          <td colSpan={2} className={style.orderDetails__table_number}>
            {i + 1}
          </td>
        </tr>
        <tr>
          <th colSpan={2} className={style.th_head}>
            зображення
          </th>
        </tr>
        <tr>
          <td colSpan={2} className={style.orderDetails__table_picture}>
            <div
              className={style.orderDetails__table_picture_item}
              style={{ backgroundImage: `url(${image[0]})` }}
            ></div>
          </td>
        </tr>
        <tr>
          <th colSpan={2} className={style.th_head}>
            назва/ артикул
          </th>
        </tr>
        <tr>
          <td colSpan={2} className={style.orderDetails__table_title}>
            <div className={style.orderDetails__table_title_row1}>
              <h2>{title}</h2>
              <span id={id} className={style.favorite}>
                {favorite ? (
                    <span 
                      className={style.activeFavorite} onClick={() => {
                      props.checkFavorire(id)
                    }}></span>
                  ) : (
                      <span 
                        className={style.hoverFavorite} onClick={() => {
                          props.checkFavorire(id)
                        }}
                      ></span>
                  )}
              </span>
            </div>
            <div className={style.orderDetails__table_title_row2}>
              <p className={style.product_sku}>
                Art: <span>{SKU}</span>
              </p>
            </div>
          </td>
        </tr>
        <tr>
          <th>ціна за шт.</th>
          <th>кількість</th>
        </tr>
        <tr>
          <td className={style.orderDetails__table_price}>
            <div>
              <p className={style.nationalPrice}>{price[0]} &#8372;</p>
            </div>
            <div>
              <p className={style.internationalPrice}>{price[1]} &#65284;</p>
            </div>
          </td>
          <td className={style.orderDetails__table_quantity}>
            <div>
              <p className={style.minQuantity}>
                Введіть кратно: <br /> {minQuantity}
              </p>
            </div>
            <div>
              <span className={style.inputDisable}>
                <span className={style.navigationWrapper}>
                  <span
                    onClick={(e) => {
                      const id = e.target.dataset.id,
                        btnType = e.target.dataset.name;
                      props.changeQuantity(id, btnType);
                    }}
                    className={style.itemUp}
                    data-name={"up"}
                    data-id={id}
                  ></span>
                  <span
                    onClick={(e) => {
                      const id = e.target.dataset.id,
                        btnType = e.target.dataset.name;
                      props.changeQuantity(id, btnType);
                    }}
                    className={style.itemDown}
                    data-name={"down"}
                    data-id={id}
                  ></span>
                </span>
              </span>
              <input
                id={id}
                min={minQuantity}
                type="number"
                value={quantity}
                readOnly={true}
              />
              <p>шт.</p>
            </div>
          </td>
        </tr>
        <tr>
          <th colSpan={2}> загальна ціна</th>
        </tr>
        <tr>
          <td colSpan={2} className={style.orderDetails__table_summaryPrice}>
            <div>
              <p className={style.nationalSummary}>10000 &#8372;</p>
            </div>
            <div>
              <p className={style.internationSummary}>1000 &#65284;</p>
            </div>
          </td>
        </tr>
        <tr>
          <td colSpan={2} className={style.orderDetails__table_basket_middle}>
            <span
              id={id}
              onClick={() => {
                props.delete(id);
              }}
              className={style.icon}
            ></span>
          </td>
        </tr>
        <br />
        <br />
        <br />
        <br />
      </React.Fragment>
    )
  );
};

export default TableBodyMobile;
