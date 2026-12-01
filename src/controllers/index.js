// Route Handlers

const homePage = (req, res) => {
    res.render('home', {title: 'Home'});
};

export { homePage };

export const vehiclesPage = (req, res) => {
  res.render('vehicles', { title: 'Vehicles' });
};
