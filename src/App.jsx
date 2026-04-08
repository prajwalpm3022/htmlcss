import { Box, Paper, Grid, Avatar, Typography, InputBase } from "@mui/material";
import "./App.css";
import Line from "./assets/Line-3.jpg";
import TerrainIcon from "@mui/icons-material/Terrain";
import DashboardIcon from "@mui/icons-material/Dashboard";
import LaptopIcon from "@mui/icons-material/Laptop";
import PieChartIcon from "@mui/icons-material/PieChart";
import WidgetsIcon from "@mui/icons-material/Widgets";
import EditNoteIcon from "@mui/icons-material/EditNote";
import TableRowsIcon from "@mui/icons-material/TableRows";
import MailIcon from "@mui/icons-material/Mail";
import FolderIcon from "@mui/icons-material/Folder";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ReorderIcon from "@mui/icons-material/Reorder";
import NotificationsIcon from "@mui/icons-material/Notifications";
import ListIcon from "@mui/icons-material/List";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import LocalAtmIcon from "@mui/icons-material/LocalAtm";
import IncompleteCircleIcon from "@mui/icons-material/IncompleteCircle";
import GroupsIcon from "@mui/icons-material/Groups";
import FacebookIcon from '@mui/icons-material/Facebook';
function App() {
  const nav_bar = {
    background: "#222D31",
    display: "flex",
    justifyContent: "flex-start",
    color: "#93a3abff",
  };
  const dashboard = {
    background: "#222D31",
    color: "#93a3abff",
    padding: "10px",
    display: "flex",
    justifyContent: "flex-start",
  };
  const iconpadding = {
    paddingRight: "20px",
  };
  const sales = {
    border: "1px solid",
    display: "flex",
    padding: "20px",
    width: "200px",
    margin: "20px 20px",
  };
  const Iconstyles = {
    border: "1px solid",
    height: "100px",
    width:'200px',
    margin: '10px',

  };
  return (
    <>
      <Box>
        <Grid container spacing={2}>
          <Grid size={2}>
            <Grid container>
              <Grid size={12} sx={nav_bar}>
                <TerrainIcon
                  fontSize="large"
                  sx={{ padding: "5px 15px 0px 5px" }}
                />
                <Typography variant="h5" sx={{ paddingTop: "5px" }}>
                  GLANCE
                </Typography>
              </Grid>
              <Grid size={12}>
                <Typography
                  variant="body1"
                  sx={{
                    background: "#222D31",
                    color: "#93a3abff",
                    paddingLeft: "50px",
                  }}
                >
                  Design DashBoard
                </Typography>
              </Grid>
              <Grid size={12}>
                <Typography
                  variant="body1"
                  color="initial"
                  sx={{
                    background: "#1A2225",
                    color: "#93a3abff",
                    padding: "10px",
                  }}
                >
                  MAIN NAVIGATION
                </Typography>
              </Grid>
              <Grid size={12}>
                <Box sx={dashboard}>
                  <DashboardIcon sx={iconpadding} />
                  <Typography variant="body1">Dashboard</Typography>{" "}
                </Box>
                <Box sx={dashboard}>
                  <LaptopIcon sx={iconpadding} />
                  <Typography variant="body1">Components</Typography>
                </Box>
                <Box sx={dashboard}>
                  <PieChartIcon sx={iconpadding} />
                  <Typography variant="body1">Charts</Typography>
                </Box>

                <Box sx={dashboard}>
                  <LaptopIcon sx={iconpadding} />
                  <Typography variant="body1">UI elements</Typography>
                </Box>
                <Box sx={dashboard}>
                  <WidgetsIcon sx={iconpadding} />
                  <Typography variant="body1">Widgets</Typography>
                </Box>
                <Box sx={dashboard}>
                  <EditNoteIcon sx={iconpadding} />
                  <Typography variant="body1">Forms</Typography>
                </Box>
                <Box sx={dashboard}>
                  <TableRowsIcon sx={iconpadding} />
                  <Typography variant="body1">Tables</Typography>
                </Box>
                <Box sx={dashboard}>
                  <MailIcon sx={iconpadding} />
                  <Typography variant="body1">MailBox</Typography>
                </Box>
                <Box sx={dashboard}>
                  <FolderIcon sx={iconpadding} />
                  <Typography variant="body1">Examples</Typography>
                </Box>
              </Grid>
              <Grid size={12}>
                <Typography
                  variant="body1"
                  color="initial"
                  sx={{
                    background: "#1A2225",
                    color: "#93a3abff",
                    padding: "10px",
                  }}
                >
                  LABELS
                </Typography>
                <Grid>
                  <Box sx={dashboard}>
                    <ArrowForwardIosIcon fontSize="small" sx={iconpadding} />
                    <Typography variant="body1">Important</Typography>
                  </Box>
                  <Box sx={dashboard}>
                    <ArrowForwardIosIcon fontSize="small" sx={iconpadding} />
                    <Typography variant="body1">Warning</Typography>
                  </Box>
                  <Box sx={dashboard}>
                    <ArrowForwardIosIcon fontSize="small" sx={iconpadding} />
                    <Typography variant="body1">Information</Typography>
                  </Box>
                  <Box sx={{ height: "99px", background: "#222D31" }}></Box>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
          <Grid size={10}>
            <Grid container spacing={12} sx={{ marginTop: "10px" }}>
              <Grid
                size={3}
                sx={{
                  margin: "10px",
                  display: "flex",
                  justifyContent: "space-evenly",
                }}
              >
                <Avatar sx={{ background: "#fcb839ff" }}>
                  <ReorderIcon />
                </Avatar>
                <Avatar sx={{ background: "#77A2AF" }}>
                  <MailIcon />
                </Avatar>
                <Avatar sx={{ background: "#54AAA7" }}>
                  <NotificationsIcon />
                </Avatar>
                <Avatar sx={{ background: "#77ABAE" }}>
                  <ListIcon />
                </Avatar>
              </Grid>
              <Grid></Grid>
              <Grid size={5}>
                <Paper
                  component="form"
                  sx={{
                    p: "2px 20px 4px 0px",
                    display: "flex",
                    alignItems: "center",
                    width: 450,
                    border: "1px solid",
                  }}
                >
                  <InputBase sx={{ ml: 1, flex: 1 }} placeholder="Search" />
                  <IconButton
                    type="button"
                    sx={{ p: "10px" }}
                    aria-label="search"
                  >
                    <SearchIcon />
                  </IconButton>
                </Paper>
              </Grid>
              <Grid>
                <Grid
                  size={12}
                  sx={{ display: "flex", justifyContent: "space-between" }}
                >
                  <Avatar size="large"></Avatar>
                  <Typography
                    variant="h5"
                    sx={{ paddingLeft: "10px", color: "red" }}
                  >
                    ADMIN NAME{" "}
                    <KeyboardArrowDownIcon sx={{ color: "#222D31" }} />
                  </Typography>
                </Grid>
                <Grid size={12}>
                  <Typography
                    variant="body1"
                    sx={{ paddingLeft: "25%", color: "#222D31" }}
                  >
                    Administrator
                  </Typography>
                </Grid>
              </Grid>
            </Grid>
            <Grid sx={{ marginLeft: "-1.3%" }}>
              <Grid
                size={12}
                sx={{
                  display: "flex",
                  justifyContent: "space-around",
                  marginTop: "30px",
                }}
              >
                <Box
                  sx={{
                    border: "1px solid",
                    display: "flex",
                    padding: "20px",
                    width: "200px",
                  }}
                >
                  <Avatar sizes="large" sx={{ background: "#7560EB" }}>
                    <AttachMoneyIcon />
                  </Avatar>
                  <Box sx={{ paddingLeft: "10px" }}>
                    <Typography variant="body1" color="initial">
                      $452
                    </Typography>
                    <Typography variant="body1" color="initial">
                      Total Revenue
                    </Typography>
                  </Box>
                </Box>
                <Box
                  sx={{
                    border: "1px solid",
                    display: "flex",
                    padding: "20px",
                    width: "200px",
                  }}
                >
                  <Avatar sx={{ background: "#FB4B6C" }}>
                    <LaptopIcon />
                  </Avatar>
                  <Box sx={{ paddingLeft: "10px" }}>
                    <Typography variant="body1" color="initial">
                      $1019
                    </Typography>
                    <Typography variant="body1" color="initial">
                      Online Revenue
                    </Typography>
                  </Box>
                </Box>
                <Box
                  sx={{
                    border: "1px solid",
                    display: "flex",
                    padding: "20px",
                    width: "200px",
                  }}
                >
                  <Avatar sx={{ background: "#1D87E3" }}>
                    <LocalAtmIcon />
                  </Avatar>
                  <Box sx={{ paddingLeft: "10px" }}>
                    <Typography variant="body1" color="initial">
                      $1012
                    </Typography>
                    <Typography variant="body1" color="initial">
                      Expenses
                    </Typography>
                  </Box>
                </Box>
                <Box
                  sx={{
                    border: "1px solid",
                    display: "flex",
                    padding: "20px",
                    width: "200px",
                  }}
                >
                  <Avatar sx={{ background: "#FBB32B" }}>
                    <IncompleteCircleIcon />
                  </Avatar>
                  <Box sx={{ paddingLeft: "10px" }}>
                    <Typography variant="body1" color="initial">
                      $450
                    </Typography>
                    <Typography variant="body1" color="initial">
                      Expenditure
                    </Typography>
                  </Box>
                </Box>
                <Box
                  sx={{
                    border: "1px solid",
                    display: "flex",
                    padding: "20px",
                    width: "200px",
                  }}
                >
                  <Avatar sx={{ background: "#01AB40" }}>
                    <GroupsIcon />
                  </Avatar>
                  <Box sx={{ paddingLeft: "10px" }}>
                    <Typography variant="body1" color="initial">
                      1450
                    </Typography>
                    <Typography variant="body1" color="initial">
                      Total Users
                    </Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid sx={{ display: "flex" }}>
                <Grid gap={2} size={7} sx={{ margin: "20px 10px 20px 10px" }}>
                  <Box sx={{ border: "1px solid" }}>
                    <img
                      src={Line}
                      alt="Weekly Report"
                      width={700}
                      height={350}
                    />
                  </Box>
                </Grid>
                <Grid>
                  <Box sx={sales}>
                    <Box sx={{ paddingLeft: "10px" }}>
                      <Typography variant="body1" color="initial">
                        Sales
                      </Typography>
                      <Typography variant="h5" color="initial">
                        1283+
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={sales}>
                    <Box sx={{ paddingLeft: "10px" }}>
                      <Typography variant="body1" color="initial">
                        Reviews
                      </Typography>
                      <Typography variant="h5" color="initial">
                        2262+
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={sales}>
                    <Box sx={{ paddingLeft: "10px" }}>
                      <Typography variant="body1" color="initial">
                        Visitors
                      </Typography>
                      <Typography variant="h5" color="initial">
                        12589+
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid>
                  <Box sx={Iconstyles}>
                    <Box>
                      <Box sx={{ background: "grey" }}>F</Box>
                      <Typography variant="h5" color="initial">
                        12589+
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={Iconstyles}>
                    <Box>
                      <Box sx={{ background: "grey" }}>F</Box>
                      <Typography variant="h5" color="initial">
                        12589+
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={Iconstyles}>
                    <Box>
                      <Box sx={{ background: "#3F558D",padding:'10px'}}><FacebookIcon/></Box>
                      <Typography variant="h5" color="initial">
                        12589+
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </>
  );
}

export default App;
