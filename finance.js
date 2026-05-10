const financeManage = () => {
  let financeList = [
    { title: "makan nasi goreng", nominal: 20000, dates: "23/02/2026" },
    { title: "beli indomie", nominal: 5000, dates: "23/02/2026" },
  ];

  let tryCount = 2;
  const delay = (ms) => {
    tryCount += 1;
    return new Promise((resolve, rejected) =>
      setTimeout(() => {
        if (tryCount >= 1) {
          resolve();
        } else {
          rejected("Please Reload");
        }
      }, ms),
    );
  };

  return {
    getData: async function () {
      await delay(1500);
      return financeList;
    },
    addData: async ({ title, nominal, dates }) => {
      await delay(5400);
      financeList.push({
        title,
        nominal,
        dates,
      });
    },
    deleteData: async (id) => {
      await delay(1500);
      financeList = financeList.filter((data, index) => index != id);
    },
  };
};

export default financeManage;
