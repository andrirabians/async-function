import errorMessage from "./errorMessage.js";
import financeManage from "./finance.js";
import setLoading from "./setLoading.js";

const formAdd = document.getElementById("form-add");
const personalFinance = document.getElementById("personal-finance");

const finance = financeManage();

const render = async () => {
  try {
    let template = "";
    setLoading(true);
    const listFinance = await finance.getData();

    listFinance.forEach((list, index) => {
      template += `<li data-id=${index}><span>${list.title} - ${list.nominal} - ${list.dates}</span> <a href="#">Delete</a></li>`;
    });

    personalFinance.innerHTML = template;
    const allDeleteButton = document.querySelectorAll("#personal-finance a");

    allDeleteButton.forEach((deleteButton) => {
      deleteButton.addEventListener("click", function (event) {
        event.preventDefault();

        const id = deleteButton.parentElement.dataset.id;

        finance.deleteData(id);
        render();
      });
    });
  } catch (error) {
    errorMessage(error);
    console.log(error);
  } finally {
    setLoading(false);
  }

  //metode then
  //   finance.getData().then((result) => {
  //     result.forEach((list, index) => {
  //       template += `<li data-id=${index}><span>${list.title} - ${list.nominal} - ${list.dates}</span> <a href="#">Delete</a></li>`;
  //     });

  //     personalFinance.innerHTML = template;
  //     const allDeleteButton = document.querySelectorAll("#personal-finance a");

  //     allDeleteButton.forEach((deleteButton) => {
  //       deleteButton.addEventListener("click", function (event) {
  //         event.preventDefault();

  //         const id = deleteButton.parentElement.dataset.id;

  //         finance.deleteData(id);
  //         render();
  //       });
  //     });
  //   });
};

if (formAdd) {
  formAdd.addEventListener("submit", async function (event) {
    event.preventDefault();
    setLoading(true);
    const formTitle = formAdd.elements["title"].value;
    const formNominal =
      "Rp. " +
      new Intl.NumberFormat("id-ID").format(formAdd.elements["nominal"].value);
    const formDates = new Intl.DateTimeFormat(["id"]).format(
      new Date(formAdd.elements["dates"].value),
    );

    await finance.addData({
      title: formTitle,
      nominal: formNominal,
      dates: formDates,
    });

    document.getElementById("form-add").reset();
    setLoading(false);
    render();
  });
}

render();

export { render };
