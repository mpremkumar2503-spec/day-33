export const getUser = (req, res) => {
  res.json({
    message: "User data fetched successfully"
  });
};

export const createUser = (req, res) => {
  console.log(req.body);

  res.json({
    message: "User created successfully",
    data: req.body
  });
};
