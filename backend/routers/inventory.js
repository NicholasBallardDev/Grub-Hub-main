const InventoryItem = require("../models/inventoryItem");
const User = require("../models/user");
const { convertStringToNumber, formatDate } = require("../utils/helper");

module.exports = {
  // GET /inventory-33861536
  getAllInventory: async (req, res) => {
    const inventory = await InventoryItem.find({});
    const totalValue = inventory.reduce((acc, { cost }) => acc + cost, 0).toFixed(2);
    const formattedInventory = inventory.map(item => ({
      ...item.toObject(), 
      purchaseDate: formatDate(item.purchaseDate),
      expirationDate: formatDate(item.expirationDate),
      createdDate: formatDate(item.createdDate),
    }))
    res.json({ inventory: formattedInventory, totalValue });
  },

  // PUT /inventory-33861536
  add: async (req, res) => {
    const userId = req.body.userId;
    const user = await User.findOne({ userId });
    try {
      const lastItem = await InventoryItem.findOne().sort({ inventoryId: -1 });
      const nextId = lastItem
        ? (parseInt(lastItem.inventoryId.substring(2)) + 1).toString().padStart(5, "0")
        : "00001";
      const inventoryId = `I-${nextId}`;

      const newItem = new InventoryItem({
        ...req.body,
        userId: userId,
        quantity: convertStringToNumber(req.body.quantity),
        cost: convertStringToNumber(req.body.cost),
        inventoryId,
      });

      await newItem.save();
      res.json({ item: newItem });
    } catch (error) {
      console.error(error.message);
      res.status(400).json({ error: error.message });
    }
  },

  // DELETE /inventory/:id-33861536
  deleteById: async (req, res) => {
    const inventoryId = req.params.id;
    const item = await InventoryItem.deleteOne({ inventoryId });
    res.json({ item });
  },
  
  // POST /update-inventory/:id-33861536
  update: async(req, res) => {
    const userId = req.body.userId
    try { 
      const updated = await InventoryItem.findOneAndUpdate({ inventoryId: req.body.inventoryId, userId },{
        ...req.body,
        quantity: convertStringToNumber(req.body.quantity),
        cost: convertStringToNumber(req.body.cost)
      });

      if(updated){
        res.json({ item: updated });
      } else{
        throw new Error("Item could not be updated")
      }
    } catch (error) {
      console.error(error.message);
      res.status(400).json({ error: error.message});
    }
  }
};
