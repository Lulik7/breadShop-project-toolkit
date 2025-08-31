import { Box, Typography } from "@mui/material";

export default function FavorateProducts() {
    return (
        <Box sx={{ flex: 1, p: 3 }}>
            <Typography variant="h4" component="h1" gutterBottom>
                Favorate Products
            </Typography>
            <Typography>Application settings will be available here</Typography>
        </Box>
    );
}
