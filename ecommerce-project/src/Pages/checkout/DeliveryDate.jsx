import dayjs from "dayjs";

export function DeliveryDate({ seletedDeliveryedOption }) {
  return (
    <div className="delivery-date">
      Delivery date: {dayjs(seletedDeliveryedOption.estimatedDeliveryTimeMs)
      .format('dddd, MMMM D')}
    </div>
  );
}