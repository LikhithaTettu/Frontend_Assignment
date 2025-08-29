
// import React, { useEffect, useState } from "react";
// import { DataGrid, GridColDef } from "@mui/x-data-grid";
// import { Box, IconButton, Typography } from "@mui/material";
// import ArrowBackIcon from "@mui/icons-material/ArrowBack";
// import { useNavigate } from "react-router-dom";

// const PreviousBookings: React.FC = () => {
//   const [rows, setRows] = useState<any[]>([]);
//   const [pageSize, setPageSize] = useState<number>(10);
//   const [page, setPage] = useState<number>(0);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const data = JSON.parse(localStorage.getItem("bookings") || "[]");

//     const withIds = data.map((item: any, idx: number) => ({
//       id: idx + 1,
//       customerName: item.passengers?.[0]?.name || "N/A",
//       origin: item.booking?.origin,
//       destination: item.booking?.destination,
//       departureDate: item.booking?.trips[0]?.departureDate,
//       passengersCount: item.booking?.passengersCount,
//       travelClass: item.booking?.travelClass,
//     }));

//     setRows(withIds);
//   }, []);

//   const columns: GridColDef[] = [
//     { field: "customerName", headerName: "Customer Name", flex: 1 },
//     // {
//     //   field: "origin",
//     //   headerName: "Origin → Destination",
//     //   flex: 1.5,
//     //   valueGetter: (params:any) =>
//     //     `${params.row.origin}`
//     //     // `${params.row.origin} → ${params.row.destination}`,
//     // },
//     // { field: "departureDate", headerName: "Departure Date", flex: 1 },
//     { field: "passengersCount", headerName: "No. of Passengers", flex: 1 },
//     { field: "travelClass", headerName: "Travel Class", flex: 1 },
//     {
//       field: "actions",
//       headerName: "Actions",
//       flex: 1,
//       renderCell: () => (
//         <Typography color="primary" sx={{ cursor: "pointer" }}>
//           View
//         </Typography>
//       ),
//     },
//   ];

//   return (
//     <Box sx={{ height: 600, width: "100%", p: 3 }}>
//       {/* Back Button */}
//       <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
//         <IconButton onClick={() => navigate("/")}>
//           <ArrowBackIcon />
//         </IconButton>
//         <Typography variant="h6" sx={{ ml: 1 }}>
//           Previous Bookings
//         </Typography>
//       </Box>

//       <Box sx={{ width: "100%", overflowX: "auto" }}>
//         <DataGrid
//           disableRowSelectionOnClick
//           autoHeight
//           pagination
//           paginationModel={{ page, pageSize }}
//           onPaginationModelChange={(model) => {
//             setPage(model.page);
//             setPageSize(model.pageSize);
//           }}
//           pageSizeOptions={[10, 25, 50, 100]}
//           rowCount={rows.length}
//           rows={rows}
//           columns={columns}
//           localeText={{
//             noRowsLabel: "No Data",
//             footerRowSelected: (count) =>
//               `${count.toLocaleString()} row(s) selected`,
//           }}
//           sx={{
//             minWidth: "1200px",
//             borderLeft: "none",
//             ".MuiDataGrid-cell": { minHeight: "50px !important" },
//             "& .MuiDataGrid-menuIcon": { display: "none" },
//             "& .MuiDataGrid-columnHeaderTitle": {
//               textOverflow: "unset",
//               color: "#1A1C1F",
//               fontSize: 12,
//               fontWeight: "600",
//             },
//             ".MuiDataGrid-columnHeaders": {
//               bgcolor: "#F3F4FA",
//               borderTopLeftRadius: 0,
//               borderTopRightRadius: 0,
//               minHeight: "90px !important",
//             },
//             "& .MuiDataGrid-withBorderColor:focus-within": { outline: "none" },
//             "& .MuiDataGrid-withBorderColor": {
//               borderColor: "#F3F4FA",
//               borderBottom: "2px solid #F3F4FA",
//             },
//             "& .MuiDataGrid-iconSeparator": { display: "none" },
//             borderColor: "#F3F4FA",
//           }}
//         />
//       </Box>
//     </Box>
//   );
// };

// export default PreviousBookings;

// import React, { useEffect, useState } from "react";
// import { DataGrid, GridColDef } from "@mui/x-data-grid";
// import {
//   Box,
//   IconButton,
//   Typography,
//   Card,
//   CardContent,
// } from "@mui/material";
// import ArrowBackIcon from "@mui/icons-material/ArrowBack";
// import { useNavigate } from "react-router-dom";

// const PreviousBookings: React.FC = () => {
//   const [rows, setRows] = useState<any[]>([]);
//   const [pageSize, setPageSize] = useState<number>(10);
//   const [page, setPage] = useState<number>(0);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const data = JSON.parse(localStorage.getItem("bookings") || "[]");

//     const withIds = data.map((item: any, idx: number) => ({
//       id: idx + 1,
//       customerName: item.passengers?.[0]?.name || "N/A",
//       origin: item.booking?.origin,
//       destination: item.booking?.destination,
//       departureDate: item.booking?.trips[0]?.departureDate,
//       passengersCount: item.booking?.passengersCount,
//       travelClass: item.booking?.travelClass,
//     }));

//     setRows(withIds);
//   }, []);

//   const columns: GridColDef[] = [
//     { field: "customerName", headerName: "Customer Name", flex: 1 },
//     { field: "passengersCount", headerName: "No. of Passengers", flex: 1 },
//     { field: "travelClass", headerName: "Travel Class", flex: 1 },
//     {
//       field: "actions",
//       headerName: "Actions",
//       flex: 1,
//       renderCell: () => (
//         <Typography color="primary" sx={{ cursor: "pointer" }}>
//           View
//         </Typography>
//       ),
//     },
//   ];

//   return (
//     <Box sx={{ p: 3 }}>
//       {/* Back Button & Heading */}
//       <Box sx={{ display: "flex", alignItems: "center" }}>
//         <IconButton onClick={() => navigate("/")}>
//           <ArrowBackIcon />
//         </IconButton>
//         <Typography variant="h6" sx={{ ml: 1 }}>
//           Previous Bookings
//         </Typography>
//       </Box>

//       {/* Table inside Card */}
//       <Card sx={{ borderRadius: 2, boxShadow: 2 }}>
//         <CardContent>
//           <DataGrid
//             disableRowSelectionOnClick
//             autoHeight
//             pagination
//             paginationModel={{ page, pageSize }}
//             onPaginationModelChange={(model) => {
//               setPage(model.page);
//               setPageSize(model.pageSize);
//             }}
//             pageSizeOptions={[10, 25, 50, 100]}
//             rowCount={rows.length}
//             rows={rows}
//             columns={columns}
//             localeText={{
//               noRowsLabel: "No Data",
//               footerRowSelected: (count) =>
//                 `${count.toLocaleString()} row(s) selected`,
//             }}
//             sx={{
//               border: "none", // remove default border
//               ".MuiDataGrid-cell": { minHeight: "50px !important" },
//               "& .MuiDataGrid-menuIcon": { display: "none" },
//               "& .MuiDataGrid-columnHeaderTitle": {
//                 textOverflow: "unset",
//                 color: "#1A1C1F",
//                 fontSize: 12,
//                 fontWeight: "600",
//               },
//               ".MuiDataGrid-columnHeaders": {
//                 bgcolor: "#F3F4FA",
//                 borderTopLeftRadius: 0,
//                 borderTopRightRadius: 0,
//                 minHeight: "60px !important",
//               },
//               "& .MuiDataGrid-withBorderColor:focus-within": { outline: "none" },
//               "& .MuiDataGrid-withBorderColor": {
//                 borderColor: "#F3F4FA",
//                 borderBottom: "2px solid #F3F4FA",
//               },
//               "& .MuiDataGrid-iconSeparator": { display: "none" },
//             }}
//           />
//         </CardContent>
//       </Card>
//     </Box>
//   );
// };

// export default PreviousBookings;




import React, { useEffect, useState } from "react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import {
  Box,
  IconButton,
  Typography,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";

const PreviousBookings: React.FC = () => {
  const [rows, setRows] = useState<any[]>([]);
  const [pageSize, setPageSize] = useState<number>(10);
  const [page, setPage] = useState<number>(0);
  const [selectedBooking, setSelectedBooking] = useState<any | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("bookings") || "[]");

    const withIds = data.map((item: any, idx: number) => ({
      id: idx + 1,
      customerName: item.passengers?.[0]?.name || "--",
      origin: item.booking?.trips?.[0]?.origin || "--",
      destination: item.booking?.trips?.[0]?.destination || "--",
      route: `${item.booking?.trips?.[0]?.origin || "--"} <-> ${
      item.booking?.trips?.[0]?.destination || "--"
      }`,
      departureDate: item.booking?.trips?.[0]?.departureDate
        ? new Date(item.booking.trips[0].departureDate).toLocaleDateString()
        : "--",
      passengersCount: item.booking?.passengersCount,
      travelClass: item.booking?.travelClass,
      rawData: item, // for dialog
    }));

    setRows(withIds);
  }, []);

  const columns: GridColDef[] = [
    {
      field: "customerName",
      headerName: "Customer Name",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "route",
      headerName: "Origin ↔ Destination",
      flex: 1.5,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "departureDate",
      headerName: "Departure Date",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "passengersCount",
      headerName: "No. of Passengers",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "travelClass",
      headerName: "Travel Class",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "actions",
      headerName: "Actions",
      flex: 1,
      align: "center",
      headerAlign: "center",
      renderCell: (params) => (
        <Typography
          color="primary"
          sx={{ cursor: "pointer", fontSize:"13px", textDecoration: "underline" }}
          onClick={() => setSelectedBooking(params.row.rawData)}
        >
          {`View >`}
        </Typography>
      ),
    },
  ];

  return (
     <Card sx={{ p: 3, borderRadius: "12px", margin: 3, height: "85vh" }}>
     
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <IconButton onClick={() => navigate("/")}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h6" sx={{ ml: 1 }}>
          Previous Bookings
        </Typography>
      </Box>

      <Card sx={{ borderRadius: 2, boxShadow: 2 }}>
        <CardContent>
          <DataGrid
            disableRowSelectionOnClick
            pagination
            paginationModel={{ page, pageSize }}
            onPaginationModelChange={(model) => {
              setPage(model.page);
              setPageSize(model.pageSize);
            }}
            pageSizeOptions={[10, 25, 50, 100]}
            rowCount={rows.length}
            rows={rows}
            columns={columns}
            localeText={{
              noRowsLabel: "No Data",
            }}
            sx={{
              border: "none",
              ".MuiDataGrid-cell": {
                minHeight: "50px !important",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              },
              "& .MuiDataGrid-menuIcon": { display: "none" },
              "& .MuiDataGrid-columnHeaderTitle": {
                textOverflow: "unset",
                color: "#1A1C1F",
                fontSize: 12,
                fontWeight: "600",
              },
              ".MuiDataGrid-columnHeaders": {
                bgcolor: "#F3F4FA",
                minHeight: "60px !important",
              },
              "& .MuiDataGrid-iconSeparator": { display: "none" },
            }}
          />
        </CardContent>
      </Card>

      
      <Dialog
        open={!!selectedBooking}
        onClose={() => setSelectedBooking(null)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Booking Details</DialogTitle>
        <DialogContent dividers>
          {/* Booking Summary */}
          {selectedBooking && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1" fontWeight="bold">
                {selectedBooking.booking?.trips?.[0]?.origin} ↔{" "}
                {selectedBooking.booking?.trips?.[0]?.destination}
              </Typography>
              <Typography>
                Departure:{" "}
                {selectedBooking.booking?.trips?.[0]?.departureDate
                  ? new Date(
                      selectedBooking.booking.trips[0].departureDate
                    ).toLocaleDateString()
                  : "N/A"}
              </Typography>
              <Typography>
                Travel Class: {selectedBooking.booking?.travelClass}
              </Typography>
              <Typography>
                Passengers: {selectedBooking.booking?.passengersCount}
              </Typography>
            </Box>
          )}

          <Divider sx={{ my: 2 }} />

          {/* Passenger Details */}
          {selectedBooking?.passengers?.map((p: any, idx: number) => (
            <Card
              key={idx}
              sx={{ mb: 2, p: 2, bgcolor: "#f9f9f9", borderRadius: 2 }}
            >
              <Typography variant="subtitle1" fontWeight="bold">
                {p.name} ({p.passengerType})
              </Typography>
              <List dense>
                <ListItem>
                  <ListItemText primary={`Age: ${p.age}`} />
                </ListItem>
                <ListItem>
                  <ListItemText primary={`Gender: ${p.gender}`} />
                </ListItem>
                <ListItem>
                  <ListItemText primary={`Passport: ${p.passportNumber}`} />
                </ListItem>
                <ListItem>
                  <ListItemText
                    primary={`Seat Preference: ${p.seatPreference}`}
                  />
                </ListItem>
                {p.guardianName && (
                  <ListItem>
                    <ListItemText primary={`Guardian: ${p.guardianName}`} />
                  </ListItem>
                )}
              </List>
            </Card>
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelectedBooking(null)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Card>
  );
};

export default PreviousBookings;















// import React from "react";
// import {
//   Box,
//   Typography,
//   IconButton,
//   Paper,
//   Select,
//   MenuItem,
// } from "@mui/material";
// import {
//   DataGrid,
//   GridColDef,
//   GridToolbar,
// } from "@mui/x-data-grid";
// import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
// import ArrowBackIcon from "@mui/icons-material/ArrowBack";
// import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

// // Dummy Data
// const rows = [
//   {
//     id: 1,
//     customer: "Raquel Welch",
//     origin: "Hyderabad",
//     destination: "Bangalore",
//     date: "Mon, 19 Sep 2024",
//     passengers: 2,
//     travelClass: "Economy",
//   },
//   {
//     id: 2,
//     customer: "Jordan Lee",
//     origin: "Delhi",
//     destination: "Mumbai",
//     date: "Fri, 22 Nov 2024",
//     passengers: 3,
//     travelClass: "Business",
//   },
//   {
//     id: 3,
//     customer: "Alex Morgan",
//     origin: "Chennai",
//     destination: "Kolkata",
//     date: "Sat, 23 Nov 2024",
//     passengers: 4,
//     travelClass: "Corporate",
//   },
// ];

// // DataGrid Columns
// const columns: GridColDef[] = [
//   { field: "customer", headerName: "Customer Name", flex: 1 },
//   // {
//   //   field: "route",
//   //   headerName: "Origin → Destination",
//   //   flex: 1.5,
//   //   valueGetter: (params) => `${params.row.origin} → ${params.row.destination}`,
//   // },
//   { field: "date", headerName: "Departure Date", flex: 1 },
//   { field: "passengers", headerName: "No. of Passengers", flex: 1 },
//   { field: "travelClass", headerName: "Travel Class", flex: 1 },
//   {
//     field: "actions",
//     headerName: "Actions",
//     flex: 1,
//     renderCell: () => (
//       <Typography
//         sx={{ color: "primary.main", fontWeight: 500, cursor: "pointer" }}
//       >
//         View
//       </Typography>
//     ),
//   },
// ];

// export default function PreviousBookings() {
//   return (
//     <Box minHeight="100vh" bgcolor="#BCC0C726" p={3}>
//       <Paper
//         sx={{
//           p: 3,
//           borderRadius: "12px",
//           border: "1px solid #E0E0E0",
//           boxShadow: "0px 16px 32px 0px #EEEFF2, 0px 8px 16px 0px #EEEFF2",
//         }}
//       >
//         {/* Header Section */}
//         <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
//           {/* Left: Back + Title */}
//           <Box display="flex" alignItems="center" gap={1}>
//             <ArrowBackIosNewIcon sx={{ cursor: "pointer" }} />
//             <Typography variant="h6" fontWeight="bold">
//               Previous Bookings
//             </Typography>
//           </Box>

//           {/* Right: Pagination Controls */}
//           <Box display="flex" alignItems="center" gap={2}>
//             <Typography variant="body2">Show</Typography>
//             <Select size="small" defaultValue={10}>
//               <MenuItem value={10}>10</MenuItem>
//               <MenuItem value={25}>25</MenuItem>
//               <MenuItem value={50}>50</MenuItem>
//             </Select>
//             <Typography variant="body2">1-10 of 129</Typography>
//             <IconButton size="small">
//               <ArrowBackIcon fontSize="small" />
//             </IconButton>
//             <IconButton size="small">
//               <ArrowForwardIosIcon fontSize="small" />
//             </IconButton>
//           </Box>
//         </Box>

//       <DataGrid
//         rows={rows}
//         columns={columns}
//         getRowId = { (row) => row.name + row.model + row.yearOfRelease }
//         initialState={{
//           pagination: {
//             paginationModel: {
//               pageSize: 10,
//             },
//           },
//         }}
//         pageSizeOptions={[10]}
//         disableRowSelectionOnClick
//         autoPageSize = {true}
//       />
//       </Paper>
//     </Box>
//   );
// }

// import React, { useEffect, useState } from "react";
// import { DataGrid, GridColDef } from "@mui/x-data-grid";
// import { Box, IconButton, Typography } from "@mui/material";
// import ArrowBackIcon from "@mui/icons-material/ArrowBack";
// import { useNavigate } from "react-router-dom";

// const PreviousBookings: React.FC = () => {
//   const [rows, setRows] = useState<any[]>([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const data = JSON.parse(localStorage.getItem("bookings") || "[]");

//     const withIds = data.map((item: any, idx: number) => ({
//       id: idx + 1,
//       customerName: item.passengers?.[0]?.name || "N/A",
//       origin: item.booking?.origin,
//       destination: item.booking?.destination,
//       departureDate: item.booking?.departureDate,
//       passengersCount: item.booking?.passengersCount,
//       travelClass: item.booking?.travelClass,
//     }));

//     setRows(withIds);
//   }, []);


//   const columns: GridColDef[] = [
//     { field: "customerName", headerName: "Customer Name", flex: 1 },
//     {
//       field: ["origin","destination"],
//       headerName: "Origin → Destination",
//       flex: 1.5,
//       renderCell: (params) => `${params.row.origin} → ${params.row.destination}`,
//     },
//     { field: "departureDate", headerName: "Departure Date", flex: 1 },
//     { field: "passengersCount", headerName: "No. of Passengers", flex: 1 },
//     { field: "travelClass", headerName: "Travel Class", flex: 1 },
//     {
//       field: "actions",
//       headerName: "Actions",
//       flex: 1,
//       renderCell: () => (
//         <Typography color="primary" sx={{ cursor: "pointer" }}>
//           View
//         </Typography>
//       ),
//     },
//   ];

//   return (
//     <Box sx={{ height: 500, width: "100%", p: 3 }}>
//       {/* Back Button */}
//       <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
//         <IconButton onClick={() => navigate("/")}>
//           <ArrowBackIcon />
//         </IconButton>
//         <Typography variant="h6" sx={{ ml: 1 }}>
//           Previous Bookings
//         </Typography>
//       </Box>

//                       {/* <TablePagination
//                                 sx={{
//                                     marginRight: { xs: 0, sm: '130px' },
//                                     '.MuiTablePagination-selectLabel': { fontWeight: 500, marginRight: '4px' },
//                                     '.MuiTablePagination-displayedRows': {
//                                         fontWeight: 500,
//                                         marginLeft: { xs: '8px', sm: '16px' },
//                                     },
//                                     '.MuiTablePagination-toolbar': {
//                                         padding: '0px !important',
//                                         minHeight: '32px',
//                                     },
//                                     '.MuiTablePagination-input': {
//                                         margin: '0px 8px',
//                                     },
//                                     '.MuiButtonBase-root.MuiIconButton-root': {
//                                         padding: '4px',
//                                         minWidth: '32px',
//                                     },
//                                     '.MuiIconButton-root': {
//                                         '&:focus': { transition: 'none', boxShadow: 'none', outline: 'none' },
//                                     },
//                                     svg: { color: '#1a1c1f', fontSize: '28px' },
//                                     '@media (max-width: 850px)': {
//                                         width: '100%',
//                                         display: 'flex',
//                                         justifyContent: 'flex-start',
//                                         order: 3,
//                                     },
//                                 }}
//                                 rowsPerPageOptions={rows.length > 0 ? [25, 50, 75, 100] : [0]}
//                                 colSpan={3}
//                                 count={count}
//                                 rowsPerPage={rowsPerPage}
//                                 page={page}
//                                 SelectProps={{
//                                     inputProps: { 'aria-label': 'show' },
//                                     native: true,
//                                     IconComponent: KeyboardArrowDownRoundedIcon,
//                                     MenuProps: {
//                                         anchorOrigin: { vertical: 'bottom', horizontal: 'left' },
//                                         transformOrigin: { vertical: 'top', horizontal: 'left' },
//                                         style: {
//                                             backgroundColor: 'lightblue',
//                                             textAlign: 'center',
//                                             color: '#1A1C1F',
//                                             fontWeight: '600',
//                                         },
//                                     },
//                                     style: {
//                                         color: '#1A1C1F',
//                                         paddingRight: '4px',
//                                         borderRadius: '4px',
//                                         textAlign: 'center',
//                                         backgroundColor: '#F3F4FA',
//                                         fontWeight: '600',
//                                     },
//                                 }}
//                                 labelRowsPerPage="Show"
//                                 onPageChange={handleChangePage}
//                                 onRowsPerPageChange={handleChangeRowsPerPage}
//                                 ActionsComponent={TablePaginationActions}
//                                 style={{ fontWeight: '700', color: '#1A1C1F' }}
//                             /> */}

//      <Box sx={{ width: '100%', overflowX: 'auto' }}>
//                             <DataGrid
//                                 disableRowSelectionOnClick
//                                 autoHeight
//                                 getRowHeight={() => 'auto'}
//                                 columns={columns}
//                                 localeText={{ noRowsLabel: 'No Data' }}
//                                 rows={rows}
//                                 hideFooter={true}
//                                 sx={{
//                                     minWidth: '1200px',
//                                     '.MuiDataGrid-cell': { minHeight: '50px !important' },
//                                     borderLeft: 'none',
//                                     '& .MuiDataGrid-menuIcon': { display: 'none' },
//                                     '& .MuiDataGrid-columnHeaderTitle': {
//                                         textOverflow: 'unset',
//                                         color: '#1A1C1F',
//                                         fontSize: 12,
//                                         fontWeight: '600',
//                                     },
//                                     '.MuiDataGrid-columnHeaders': {
//                                         bgcolor: '#F3F4FA',
//                                         borderTopLeftRadius: 0,
//                                         borderTopRightRadius: 0,
//                                         minHeight: '90px !important',
//                                     },
//                                     '& .MuiDataGrid-withBorderColor:focus-within': { outline: 'none' },
//                                     '& .MuiDataGrid-withBorderColor': {
//                                         borderColor: '#F3F4FA',
//                                         borderBottom: '2px solid #F3F4FA',
//                                     },
//                                     '.MuiButtonBase-root.MuiIconButton-root.MuiIconButton-sizeMedium': {
//                                         backgroundColor: 'unset',
//                                         color: 'unset',
//                                     },
//                                     '& .MuiDataGrid-iconSeparator': { display: 'none' },
//                                     borderColor: '#F3F4FA',
//                                 }}
//                             />
//                         </Box>
//                     </Box>
//   );
// };

// export default PreviousBookings;

